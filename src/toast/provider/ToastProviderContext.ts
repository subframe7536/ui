import type { Accessor } from 'solid-js'
import { createMemo, createSignal, createStore, untrack } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import { containsComposed, getActiveElement } from '../../internals/overlay/dom'
import { createTimeout } from '../../internals/timeout-manager'
import type { TimeoutController } from '../../internals/timeout-manager'

import { generateToastId } from '../createToastManager'
import type {
  ToastManagerAddOptions,
  ToastManagerPromiseOptions,
  ToastManagerUpdateOptions,
  ToastObject,
} from '../useToastManager'
import { isFocusVisible } from '../utils/focusVisible'
import { resolvePromiseOptions } from '../utils/resolvePromiseOptions'

export type ToastInternalUpdateOptions<Data extends object> = Partial<
  Omit<ToastObject<Data>, 'id' | 'updateKey'>
>

/**
 * A toast once it lives in the provider state. `addToast` is the only way in and it always
 * assigns `updateKey`, so unlike the public `ToastObject` it is never missing.
 */
export type StoredToast<Data extends object = any> = ToastObject<Data> & { updateKey: number }

export interface ToastMetadata {
  value: StoredToast
  domIndex: number
  visibleIndex: number
  offsetY: number
}

interface TimerInfo {
  timeout?: TimeoutController | undefined
  /** Timestamp of the last time the timeout started running. */
  start: number
  /** Full timeout duration, used to restart a timer that elapsed while throttled. */
  delay: number
  /** Time left before the toast auto-dismisses, excluding any paused time. */
  remaining: number
  callback: () => void
}

function createToastMetadata(toasts: ReadonlyArray<StoredToast>): Map<string, ToastMetadata> {
  const metadata = new Map<string, ToastMetadata>()
  let visibleIndex = 0
  let offsetY = 0

  toasts.forEach((toast, toastIndex) => {
    const isEnding = toast.transitionStatus === 'ending'
    metadata.set(toast.id, {
      value: toast,
      domIndex: toastIndex,
      visibleIndex: isEnding ? -1 : visibleIndex,
      offsetY,
    })

    offsetY += toast.height || 0

    if (!isEnding) {
      visibleIndex += 1
    }
  })

  return metadata
}

function applyLimitedInPlace(toasts: Array<StoredToast>, limit: number): void {
  let activeIndex = 0
  for (const toast of toasts) {
    if (toast.transitionStatus === 'ending') {
      continue
    }
    const limited = activeIndex >= limit
    activeIndex += 1
    if (toast.limited !== limited) {
      toast.limited = limited
    }
  }
}

export interface ToastProviderContextValue {
  readonly toasts: Accessor<Array<StoredToast>>
  readonly isEmpty: Accessor<boolean>
  readonly hovering: Accessor<boolean>
  readonly setHovering: (value: boolean) => void
  readonly focused: Accessor<boolean>
  readonly setFocused: (value: boolean) => void
  readonly isWindowFocused: Accessor<boolean>
  readonly setIsWindowFocused: (value: boolean) => void
  readonly isDocumentVisible: Accessor<boolean>
  readonly setIsDocumentVisible: (value: boolean) => void
  readonly expanded: Accessor<boolean>
  readonly isExpandedOrOutOfFocusNow: () => boolean
  readonly viewport: Accessor<HTMLElement | null>
  readonly setViewport: (el: HTMLElement | null) => void
  readonly prevFocusElement: Accessor<HTMLElement | null>
  readonly setPrevFocusElement: (el: HTMLElement | null) => void
  setToastElement: (id: string, el: HTMLElement | null) => void
  getToastElement: (id: string) => HTMLElement | null
  getToast: (id: string) => StoredToast | undefined
  getToastIndex: (id: string) => number
  getToastVisibleIndex: (id: string) => number
  getToastOffsetY: (id: string) => number
  syncProviderProps: (timeout: number, limit: number) => void
  addToast: <Data extends object>(toast: ToastManagerAddOptions<Data>) => string
  updateToast: <Data extends object>(
    id: string,
    updates:
      | ToastManagerUpdateOptions<Data>
      | ((prevToast: ToastObject<Data>) => ToastManagerUpdateOptions<Data>),
  ) => void
  updateToastInternal: <Data extends object>(
    id: string,
    updates: ToastInternalUpdateOptions<Data>,
    resetTimer?: boolean,
    markUpdated?: boolean,
  ) => void
  closeToast: (toastId?: string) => void
  removeToast: (toastId: string, skipOnRemove?: boolean) => void
  promiseToast: <Value, Data extends object>(
    promiseValue: Promise<Value>,
    options: ToastManagerPromiseOptions<Value, Data>,
  ) => Promise<Value>
  pauseTimers: () => void
  resumeTimers: () => void
  restoreFocusToPrevElement: () => boolean
  handleDocumentPointerDown: (event: PointerEvent) => void
  disposeTimers: () => void
}

export function createToastProviderState(
  initialTimeout: number,
  initialLimit: number,
): ToastProviderContextValue {
  const [store, setStore] = createStore<{ toasts: Array<StoredToast> }>({ toasts: [] })
  const toasts: Accessor<Array<StoredToast>> = () => store.toasts

  const initialVisible =
    typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true

  const [hovering, setHoveringSignal] = createSignal(false)
  const [focused, setFocusedSignal] = createSignal(false)
  const [isWindowFocused, setIsWindowFocusedSignal] = createSignal(true)
  const [isDocumentVisible, setIsDocumentVisibleSignal] = createSignal(initialVisible)
  const [viewport, setViewport] = createSignal<HTMLElement | null>(null)
  const [prevFocusElement, setPrevFocusElement] = createSignal<HTMLElement | null>(null)

  // Synchronous mirrors for immediate timer pause/resume checks before Solid 2 flushes memos.
  let hoveringNow = false
  let focusedNow = false
  let windowFocusedNow = true
  let documentVisibleNow = initialVisible
  let timeoutNow = initialTimeout
  let limitNow = initialLimit

  function setHovering(value: boolean) {
    hoveringNow = value
    setHoveringSignal(value)
  }

  function setFocused(value: boolean) {
    focusedNow = value
    setFocusedSignal(value)
  }

  function setIsWindowFocused(value: boolean) {
    windowFocusedNow = value
    setIsWindowFocusedSignal(value)
  }

  function setIsDocumentVisible(value: boolean) {
    documentVisibleNow = value
    setIsDocumentVisibleSignal(value)
  }

  function isExpandedOrOutOfFocusNow(): boolean {
    return hoveringNow || focusedNow || !windowFocusedNow || !documentVisibleNow
  }

  const toastElements = new Map<string, HTMLElement | null>()

  const toastMetadata = createMemo(() => createToastMetadata(store.toasts))
  const isEmpty = createMemo(() => store.toasts.length === 0)
  const expanded = createMemo(() => hovering() || focused())

  const timers = new Map<string, TimerInfo>()
  const endingIds = new Set<string>()
  let areTimersPaused = false
  let areTimersSuspended = false

  function setToastElement(id: string, el: HTMLElement | null) {
    if (el) {
      toastElements.set(id, el)
    } else {
      toastElements.delete(id)
    }
  }

  function getToastElement(id: string): HTMLElement | null {
    return toastElements.get(id) ?? null
  }

  function getToast(id: string): StoredToast | undefined {
    return toastMetadata().get(id)?.value
  }

  function getToastIndex(id: string): number {
    return toastMetadata().get(id)?.domIndex ?? -1
  }

  function getToastVisibleIndex(id: string): number {
    return toastMetadata().get(id)?.visibleIndex ?? -1
  }

  function getToastOffsetY(id: string): number {
    return toastMetadata().get(id)?.offsetY ?? 0
  }

  function resetPausedStateIfNoTimersRemain() {
    if (timers.size === 0) {
      areTimersPaused = false
    }
  }

  function handleTimerFired(id: string) {
    timers.delete(id)
    resetPausedStateIfNoTimersRemain()
  }

  function stopTimers() {
    timers.forEach((timer) => {
      if (timer.timeout?.isStarted()) {
        timer.timeout.clear()
        timer.remaining = Math.max(timer.remaining - (Date.now() - timer.start), 0)
      }
    })
  }

  function startTimers() {
    timers.forEach((timer, id) => {
      timer.remaining = timer.remaining > 0 ? timer.remaining : timer.delay
      timer.timeout ??= createTimeout()
      timer.timeout.start(timer.remaining, () => {
        handleTimerFired(id)
        timer.callback()
      })
      timer.start = Date.now()
    })
  }

  function pauseTimers() {
    if (areTimersPaused) {
      return
    }
    areTimersPaused = true
    stopTimers()
  }

  function resumeTimers() {
    if (!areTimersPaused) {
      return
    }
    areTimersPaused = false
    if (!areTimersSuspended) {
      startTimers()
    }
  }

  function clearTimers() {
    timers.forEach((timer) => {
      timer.timeout?.clear()
    })
    timers.clear()
    areTimersPaused = false
  }

  function clearTimer(id: string) {
    const timer = timers.get(id)
    timer?.timeout?.clear()
    timers.delete(id)
    resetPausedStateIfNoTimersRemain()
  }

  function scheduleTimer(id: string, delay: number, callback: () => void) {
    const start = Date.now()
    const shouldStartActive = !areTimersSuspended && !isExpandedOrOutOfFocusNow()
    const currentTimeout = shouldStartActive ? createTimeout() : undefined

    currentTimeout?.start(delay, () => {
      handleTimerFired(id)
      callback()
    })

    timers.set(id, {
      timeout: currentTimeout,
      start,
      delay,
      remaining: delay,
      callback,
    })
  }

  function syncProviderProps(nextTimeout: number, nextLimit: number) {
    const limitChanged = limitNow !== nextLimit

    if (timeoutNow === nextTimeout && !limitChanged) {
      return
    }

    timeoutNow = nextTimeout
    limitNow = nextLimit

    if (limitChanged) {
      untrack(() => {
        setStore((draft) => {
          applyLimitedInPlace(draft.toasts, nextLimit)
        })
      })
    }
  }

  function removeToast(toastId: string, skipOnRemove: boolean = false) {
    untrack(() => {
      const index = store.toasts.findIndex((t) => t.id === toastId)
      if (index === -1) {
        return
      }

      const onRemove = store.toasts[index]?.onRemove
      if (!skipOnRemove) {
        onRemove?.()
      }

      toastElements.delete(toastId)
      endingIds.delete(toastId)

      let remainingCount = 0
      setStore((draft) => {
        const idx = draft.toasts.findIndex((t) => t.id === toastId)
        if (idx !== -1) {
          draft.toasts.splice(idx, 1)
        }
        remainingCount = draft.toasts.length
      })

      if (remainingCount === 0) {
        setHovering(false)
        setFocused(false)
      }
    })
  }

  function updateToastInternal<Data extends object>(
    id: string,
    updates: ToastInternalUpdateOptions<Data>,
    resetTimer: boolean = false,
    markUpdated: boolean = false,
  ) {
    untrack(() => {
      const prevToast = store.toasts.find((t) => t.id === id)
      if (!prevToast) {
        return
      }

      // Ignore updates for toasts that are already closing.
      if (prevToast.transitionStatus === 'ending') {
        return
      }

      const prevTimeoutVal = prevToast.timeout ?? timeoutNow
      const wasLoading = prevToast.type === 'loading'

      let nextTimeoutVal = prevTimeoutVal
      let nextType = prevToast.type
      let nextStatus: StoredToast['transitionStatus'] = prevToast.transitionStatus

      setStore((draft) => {
        const target = draft.toasts.find((t) => t.id === id)
        if (!target || target.transitionStatus === 'ending') {
          return
        }
        Object.assign(target, updates)
        if (markUpdated) {
          target.updateKey += 1
        }
        nextTimeoutVal = target.timeout ?? timeoutNow
        nextType = target.type
        nextStatus = target.transitionStatus
      })

      const timeoutUpdated = Object.hasOwn(updates, 'timeout')
      const shouldHaveTimer =
        (nextStatus as StoredToast['transitionStatus']) !== 'ending' &&
        nextType !== 'loading' &&
        nextTimeoutVal > 0

      const hasTimer = timers.has(id)
      const timeoutChanged = prevTimeoutVal !== nextTimeoutVal

      if (!shouldHaveTimer && hasTimer) {
        clearTimer(id)
        return
      }

      if (
        shouldHaveTimer &&
        (!hasTimer || timeoutChanged || timeoutUpdated || wasLoading || resetTimer)
      ) {
        clearTimer(id)
        scheduleTimer(id, nextTimeoutVal, () => closeToast(id))
        if (isExpandedOrOutOfFocusNow()) {
          pauseTimers()
        }
      }
    })
  }

  function addToast<Data extends object>(toast: ToastManagerAddOptions<Data>): string {
    return untrack(() => {
      const id = toast.id || generateToastId()

      if (toast.id) {
        const existingToast = store.toasts.find((t) => t.id === toast.id)

        if (existingToast) {
          if (existingToast.transitionStatus === 'ending') {
            removeToast(toast.id, true)
          } else {
            const { id: _ignoredId, transitionStatus: _ignoredStatus, ...updates } = toast
            updateToastInternal(toast.id, updates, true, true)
            return toast.id
          }
        }
      }

      const toastToAdd: StoredToast<Data> = {
        ...toast,
        id,
        updateKey: 0,
        transitionStatus: 'starting',
      }

      setStore((draft) => {
        draft.toasts.unshift(toastToAdd)
        applyLimitedInPlace(draft.toasts, limitNow)
      })

      const duration = toastToAdd.timeout ?? timeoutNow
      if (toastToAdd.type !== 'loading' && duration > 0) {
        scheduleTimer(id, duration, () => closeToast(id))
      }

      if (isExpandedOrOutOfFocusNow()) {
        pauseTimers()
      }

      return id
    })
  }

  function updateToast<Data extends object>(
    id: string,
    updates:
      | ToastManagerUpdateOptions<Data>
      | ((prevToast: ToastObject<Data>) => ToastManagerUpdateOptions<Data>),
  ) {
    untrack(() => {
      const prevToast = store.toasts.find((t) => t.id === id)
      if (!prevToast || prevToast.transitionStatus === 'ending') {
        return
      }

      const resolvedUpdates =
        typeof updates === 'function' ? updates({ ...(prevToast as ToastObject<Data>) }) : updates

      updateToastInternal(id, resolvedUpdates, false, true)
    })
  }

  function restoreFocusToPrevElement(): boolean {
    return untrack(() => {
      const prevEl = prevFocusElement()
      const vp = viewport()
      const doc = prevEl?.ownerDocument ?? vp?.ownerDocument ?? document
      if (prevEl === doc.body) {
        ;(getActiveElement(doc) as HTMLElement | null)?.blur()
      } else {
        prevEl?.focus({ preventScroll: true })
      }
      const activeEl = getActiveElement(doc)
      const restored = !vp || !activeEl || !containsComposed(vp, activeEl)
      if (restored) {
        setPrevFocusElement(null)
      }
      return restored
    })
  }

  function handleFocusManagement(toastId: string | undefined) {
    untrack(() => {
      const vp = viewport()
      const doc = vp?.ownerDocument ?? document
      const activeEl = getActiveElement(doc)
      if (!vp || !activeEl || !containsComposed(vp, activeEl) || !isFocusVisible(activeEl)) {
        return
      }

      if (toastId === undefined) {
        restoreFocusToPrevElement()
        return
      }

      const currentIndex = store.toasts.findIndex((t) => t.id === toastId)

      const scan = (from: number, step: number) => {
        for (let index = from; index >= 0 && index < store.toasts.length; index += step) {
          const item = store.toasts[index]
          const element = item ? getToastElement(item.id) : null
          if (item && item.transitionStatus !== 'ending' && element && !element.inert) {
            return element
          }
        }
        return null
      }

      const nextElement = scan(currentIndex + 1, 1) ?? scan(currentIndex - 1, -1)

      if (nextElement) {
        nextElement.focus()
      } else {
        restoreFocusToPrevElement()
      }
    })
  }

  function closeToast(toastId?: string) {
    untrack(() => {
      const closeAll = toastId === undefined
      let toastsToClose: Array<{ onClose?: (() => void) | undefined; wasEnding: boolean }>

      if (closeAll) {
        toastsToClose = store.toasts.map((t) => {
          const wasEnding = t.transitionStatus === 'ending' || endingIds.has(t.id)
          endingIds.add(t.id)
          return {
            onClose: t.onClose,
            wasEnding,
          }
        })
        clearTimers()
      } else {
        const toast = store.toasts.find((t) => t.id === toastId)
        if (!toast) {
          return
        }
        const wasEnding = toast.transitionStatus === 'ending' || endingIds.has(toastId)
        endingIds.add(toastId)
        toastsToClose = [{ onClose: toast.onClose, wasEnding }]
        clearTimer(toastId)
      }

      let hasActiveToasts = false
      setStore((draft) => {
        for (const item of draft.toasts) {
          if (closeAll || item.id === toastId) {
            item.transitionStatus = 'ending'
            item.height = 0
          }
        }
        applyLimitedInPlace(draft.toasts, limitNow)
        hasActiveToasts = draft.toasts.some((t) => t.transitionStatus !== 'ending')
      })

      if (!hasActiveToasts) {
        setHovering(false)
        setFocused(false)
      }

      toastsToClose.forEach((toast) => {
        if (!toast.wasEnding) {
          toast.onClose?.()
        }
      })

      handleFocusManagement(toastId)
    })
  }

  function promiseToast<Value, Data extends object>(
    promiseValue: Promise<Value>,
    options: ToastManagerPromiseOptions<Value, Data>,
  ): Promise<Value> {
    const loadingOptions = resolvePromiseOptions(options.loading)
    const id = addToast({
      ...loadingOptions,
      type: 'loading',
    })

    const handledPromise = promiseValue
      .then((result: Value) => {
        const successOptions = resolvePromiseOptions(options.success, result)
        updateToast(id, {
          ...successOptions,
          type: 'success',
          timeout: successOptions.timeout,
        })

        return result
      })
      .catch((error: unknown) => {
        const errorOptions = resolvePromiseOptions(options.error, error)
        updateToast(id, {
          ...errorOptions,
          type: 'error',
          timeout: errorOptions.timeout,
        })

        return Promise.reject(error)
      })

    if (Object.hasOwn(options, 'setPromise')) {
      ;(options as unknown as { setPromise: (p: Promise<Value>) => void }).setPromise(
        handledPromise,
      )
    }

    return handledPromise
  }

  function handleDocumentPointerDown(event: PointerEvent) {
    if (event.pointerType !== 'touch') {
      return
    }

    const vp = untrack(viewport)
    const path = event.composedPath()
    const target = (path[0] ?? event.target) as Node | null
    if (vp && target && containsComposed(vp, target)) {
      return
    }

    resumeTimers()
    setHovering(false)
    setFocused(false)
  }

  function disposeTimers() {
    areTimersSuspended = true
    stopTimers()
    clearTimers()
  }

  return {
    toasts,
    isEmpty,
    hovering,
    setHovering,
    focused,
    setFocused,
    isWindowFocused,
    setIsWindowFocused,
    isDocumentVisible,
    setIsDocumentVisible,
    expanded,
    isExpandedOrOutOfFocusNow,
    viewport,
    setViewport,
    prevFocusElement,
    setPrevFocusElement,
    setToastElement,
    getToastElement,
    getToast,
    getToastIndex,
    getToastVisibleIndex,
    getToastOffsetY,
    syncProviderProps,
    addToast,
    updateToast,
    updateToastInternal,
    closeToast,
    removeToast,
    promiseToast,
    pauseTimers,
    resumeTimers,
    restoreFocusToPrevElement,
    handleDocumentPointerDown,
    disposeTimers,
  }
}

const [ToastProviderContext, , useOptionalToastProviderContext] =
  createContextProvider<ToastProviderContextValue>('ToastProvider')

export { ToastProviderContext }

export function useToastProviderContext(): ToastProviderContextValue {
  const context = useOptionalToastProviderContext()
  if (!context) {
    throw new Error('Base UI: useToastManager must be used within <Toast.Provider>.')
  }
  return context
}
