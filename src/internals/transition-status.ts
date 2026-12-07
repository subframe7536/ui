import type { Accessor } from 'solid-js'
import { createEffect, createMemo, createSignal, getOwner, onCleanup, untrack } from 'solid-js'

export type TransitionStatus = 'starting' | 'idle' | 'ending'

export interface CreateTransitionStatusOptions {
  open: Accessor<boolean>
  element?: Accessor<HTMLElement | null | undefined>
  onOpenChangeComplete?: (open: boolean) => void
}

export interface TransitionStatusController {
  mounted: Accessor<boolean>
  transitionStatus: Accessor<TransitionStatus>
  dataAttrs: {
    readonly 'data-open'?: string
    readonly 'data-closed'?: string
    readonly 'data-starting-style'?: string
    readonly 'data-ending-style'?: string
  }
  /**
   * Creates a `ref` callback that registers an element for exit-animation detection
   * and automatically unregisters it when the calling owner cleans up.
   */
  createElementRef: () => (element: HTMLElement) => void
}

function getFiniteAnimations(element: HTMLElement): Array<Animation> {
  if (typeof element.getAnimations !== 'function') {
    return []
  }
  return element.getAnimations().filter((animation) => {
    const timing = animation.effect?.getComputedTiming()
    return timing ? Number.isFinite(timing.duration) : true
  })
}

export function createTransitionStatus(
  options: CreateTransitionStatusOptions,
): TransitionStatusController {
  const elements = new Set<HTMLElement>()
  let rafId: number | undefined
  let version = 0

  const hasWebAnimations = (): boolean => {
    for (const el of elements) {
      if (typeof el.getAnimations === 'function') {
        return true
      }
    }
    return false
  }

  const openState = createMemo<{ isOpen: boolean; gen: number }>((prev) => {
    const isOpen = options.open()
    if (!prev) {
      return { isOpen, gen: 0 }
    }
    if (isOpen === prev.isOpen) {
      return prev
    }
    return { isOpen, gen: prev.gen + 1 }
  })

  const [settledGen, setSettledGen] = createSignal(0)

  const transitionStatus = createMemo<TransitionStatus>(() => {
    const { isOpen, gen } = openState()
    if (gen === 0 || settledGen() >= gen) {
      return 'idle'
    }
    if (isOpen) {
      return typeof requestAnimationFrame === 'function' ? 'starting' : 'idle'
    }
    return hasWebAnimations() ? 'ending' : 'idle'
  })

  const mounted = createMemo<boolean>(() => {
    const { isOpen, gen } = openState()
    if (isOpen) {
      return true
    }
    if (gen === 0 || settledGen() >= gen) {
      return false
    }
    return hasWebAnimations()
  })

  function cancelPendingFrame() {
    if (rafId !== undefined && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId)
      rafId = undefined
    }
  }

  if (getOwner()) {
    onCleanup(() => {
      version += 1
      cancelPendingFrame()
      elements.clear()
    })
  }

  if (options.element) {
    createEffect(options.element, (el) => {
      if (!el) {
        return
      }
      elements.add(el)
      return () => {
        elements.delete(el)
      }
    })
  }

  createEffect(openState, ({ isOpen, gen }) => {
    if (gen === 0) {
      return
    }

    version += 1
    const currentVersion = version
    cancelPendingFrame()

    if (isOpen) {
      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(() => {
          rafId = undefined
          if (currentVersion !== version) {
            return
          }
          setSettledGen(gen)
          untrack(() => options.onOpenChangeComplete?.(true))
        })
      } else {
        untrack(() => options.onOpenChangeComplete?.(true))
      }
      return
    }

    const finishClose = () => {
      if (currentVersion !== version) {
        return
      }
      setSettledGen(gen)
      untrack(() => options.onOpenChangeComplete?.(false))
    }

    if (!hasWebAnimations()) {
      untrack(() => options.onOpenChangeComplete?.(false))
      return
    }

    const checkExitAnimations = () => {
      if (currentVersion !== version) {
        return
      }

      const animations: Array<Animation> = []
      for (const el of elements) {
        animations.push(...getFiniteAnimations(el))
      }

      if (animations.length === 0) {
        finishClose()
        return
      }

      void Promise.allSettled(animations.map((a) => a.finished)).then(() => {
        finishClose()
      })
    }

    // Wait a frame so Solid flushes `data-ending-style` / `data-closed` to the DOM
    // and CSS transitions start before querying `element.getAnimations()`.
    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(() => {
        rafId = undefined
        checkExitAnimations()
      })
    } else {
      queueMicrotask(checkExitAnimations)
    }
  })

  const dataAttrs: TransitionStatusController['dataAttrs'] = {
    get 'data-open'() {
      return options.open() ? '' : undefined
    },
    get 'data-closed'() {
      return options.open() ? undefined : ''
    },
    get 'data-starting-style'() {
      return transitionStatus() === 'starting' ? '' : undefined
    },
    get 'data-ending-style'() {
      return transitionStatus() === 'ending' ? '' : undefined
    },
  }

  function createElementRef(): (element: HTMLElement) => void {
    let current: HTMLElement | undefined
    const release = () => {
      if (current) {
        elements.delete(current)
        current = undefined
      }
    }
    if (getOwner()) {
      onCleanup(release)
    }
    return (element: HTMLElement) => {
      if (current === element) {
        return
      }
      release()
      current = element
      elements.add(element)
    }
  }

  return {
    mounted,
    transitionStatus,
    dataAttrs,
    createElementRef,
  }
}
