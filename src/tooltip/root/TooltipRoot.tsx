import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, onCleanup, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { containsComposed } from '../../internals/overlay/dom'
import { isTopOverlay, pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { isPointerInSafeArea } from '../../internals/overlay/safe-polygon'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import { createTransitionStatus } from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalTooltipProviderContext } from '../provider/TooltipProviderContext'
import type { TooltipHandle } from '../store/TooltipHandle'
import { createTooltipChangeEventDetails } from '../utils/event-details'
import type { InternalTooltipEventDetails } from '../utils/event-details'

import { TooltipRootProvider } from './TooltipRootContext'
import type {
  TooltipContextValue,
  TooltipInstantType,
  TooltipRootActions,
  TooltipRootChangeEventDetails,
  TooltipRootChangeEventReason,
  TooltipTriggerRegistration,
} from './TooltipRootContext'

export type { TooltipRootActions, TooltipRootChangeEventDetails, TooltipRootChangeEventReason }

export interface TooltipRootState {}

export interface TooltipRootProps<Payload = unknown> {
  /**
   * Whether the tooltip is initially open.
   *
   * To render a controlled tooltip, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Whether the tooltip is currently open.
   */
  open?: boolean | undefined
  /**
   * Event handler called when the tooltip is opened or closed.
   */
  onOpenChange?: ((open: boolean, eventDetails: TooltipRootChangeEventDetails) => void) | undefined
  /**
   * Event handler called after any animations complete when the tooltip is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * Whether the tooltip contents can be hovered without closing the tooltip.
   * @default false
   */
  disableHoverablePopup?: boolean | undefined
  /**
   * Determines which axis the tooltip should track the cursor on.
   * @default 'none'
   */
  trackCursorAxis?: 'none' | 'x' | 'y' | 'both' | undefined
  /**
   * A callback ref to imperative actions.
   * - `unmount`: Ends the closing phase of the tooltip after an externally controlled closing animation finishes.
   * Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the tooltip completes closing on its own.
   * Whether it leaves the DOM is decided by `keepMounted` on the portal.
   * - `close`: Closes the tooltip imperatively when called.
   */
  actionsRef?: ((actions: TooltipRootActions) => void) | undefined
  /**
   * Whether the tooltip is disabled.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * A handle to associate the tooltip with a trigger.
   * If specified, allows external triggers to control the tooltip's open state.
   * Can be created with the `Tooltip.createHandle()` method.
   */
  handle?: TooltipHandle<Payload> | undefined
  /**
   * The content of the tooltip.
   * This can be a regular JSX node or a render function that receives the `payload` of the active trigger.
   */
  children?: JSX.Element | ((props: { payload: Payload | undefined }) => JSX.Element)
  /**
   * ID of the trigger that the tooltip is associated with.
   * This is useful in conjunction with the `open` prop to create a controlled tooltip.
   * There's no need to specify this prop when the tooltip is uncontrolled (that is, when the `open` prop is not set).
   */
  triggerId?: string | null | undefined
  /**
   * ID of the trigger that the tooltip is associated with.
   * This is useful in conjunction with the `defaultOpen` prop to create an initially open tooltip.
   */
  defaultTriggerId?: string | null | undefined
}

/**
 * Groups all parts of the tooltip.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipRoot<Payload = unknown>(props: TooltipRootProps<Payload>): JSX.Element {
  const providerCtx = useOptionalTooltipProviderContext()
  const rootId = createId(undefined, 'tooltip-root')()

  const disabled = createMemo(() => props.disabled ?? false)
  const disableHoverablePopup = createMemo(() => props.disableHoverablePopup ?? false)
  const trackCursorAxis = createMemo(() => props.trackCursorAxis ?? 'none')

  const [open, setOpenState] = createControllableValue<boolean, TooltipRootChangeEventDetails>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
    onChange(nextOpen, eventDetails) {
      props.onOpenChange?.(nextOpen, eventDetails)
    },
  })

  const [unmountPrevented, setUnmountPrevented] = createSignal(false)

  const transition = createTransitionStatus({
    open,
    onOpenChangeComplete(nextOpen) {
      if (!nextOpen && untrack(unmountPrevented)) {
        return
      }
      props.onOpenChangeComplete?.(nextOpen)
    },
  })

  const mounted = createMemo(() => transition.mounted() || unmountPrevented())

  const [instantType, setInstantType] = createSignal<TooltipInstantType>(undefined)
  const [lastOpenChangeReason, setLastOpenChangeReason] = createSignal<
    TooltipRootChangeEventReason | undefined
  >(undefined)
  const [activeTriggerIdState, setActiveTriggerIdState] = createSignal<string | null>(
    untrack(() => props.triggerId ?? props.defaultTriggerId ?? null),
  )
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [previousTriggerRect, setPreviousTriggerRect] = createSignal<DOMRect | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [payload, setPayload] = createSignal<Payload | undefined>(undefined)
  const [closeDelay, setCloseDelay] = createSignal(0)
  const [closeOnClick, setCloseOnClick] = createSignal(true)
  const [cursorCoords, setCursorCoords] = createSignal<{ x: number; y: number } | undefined>(
    undefined,
  )
  const [pointerOrigin, setPointerOrigin] = createSignal<readonly [number, number] | undefined>(
    undefined,
  )
  const [side, setSide] = createSignal<Side>('top')
  const [align, setAlign] = createSignal<Align>('center')
  const [isPointerInPopup, setIsPointerInPopup] = createSignal(false)
  const [isPointerInTrigger, setIsPointerInTrigger] = createSignal(false)

  const openTimer = createTimeout()
  const closeTimer = createTimeout()

  const localTriggers = new Map<string, TooltipTriggerRegistration<Payload>>()
  const [triggersVersion, setTriggersVersion] = createSignal(0)

  const activeTriggerId = createMemo<string | null>(() =>
    props.triggerId !== undefined ? props.triggerId : activeTriggerIdState(),
  )

  function setActiveTriggerId(id: string | null) {
    setActiveTriggerIdState(id)
  }

  function findTrigger(triggerId: string): TooltipTriggerRegistration<Payload> | undefined {
    const local = localTriggers.get(triggerId)
    if (local) {
      return local
    }
    const handleTrigger = untrack(() => props.handle)?.getTrigger(triggerId)
    if (!handleTrigger) {
      return undefined
    }
    return {
      id: handleTrigger.id,
      element: handleTrigger.element,
      payload: handleTrigger.payload,
      closeOnClick: () => true,
      closeDelay: () => 0,
    }
  }

  function capturePreviousTriggerRect() {
    const el = untrack(triggerElement)
    if (el) {
      setPreviousTriggerRect(el.getBoundingClientRect())
    }
  }

  let cleanupSafePolygon: (() => void) | undefined

  function stopSafePolygonTracking() {
    cleanupSafePolygon?.()
    cleanupSafePolygon = undefined
  }

  function startSafePolygonTracking(origin: readonly [number, number], closeDelayMs: number) {
    stopSafePolygonTracking()
    const anchor = untrack(triggerElement)
    const floating = untrack(popupElement) ?? untrack(positionerElement)
    if (!anchor || !floating) {
      return
    }
    const doc = anchor.ownerDocument
    const onMove = (event: MouseEvent) => {
      if (!untrack(open)) {
        stopSafePolygonTracking()
        return
      }
      const target = event.target as Node | null
      const currentAnchor = untrack(triggerElement)
      const currentPopup = untrack(popupElement)
      if (
        (currentAnchor && target && containsComposed(currentAnchor, target)) ||
        (currentPopup && target && containsComposed(currentPopup, target))
      ) {
        stopSafePolygonTracking()
        return
      }
      const currentFloating = currentPopup ?? untrack(positionerElement)
      if (
        currentAnchor &&
        currentFloating &&
        isPointerInSafeArea(event, untrack(side), currentAnchor, currentFloating, origin)
      ) {
        return
      }
      stopSafePolygonTracking()
      if (closeDelayMs > 0) {
        scheduleClose(closeDelayMs, () => {
          if (!untrack(isPointerInPopup) && !untrack(isPointerInTrigger)) {
            setOpen(false, createTooltipChangeEventDetails(REASONS.triggerHover, event))
          }
        })
      } else {
        setOpen(false, createTooltipChangeEventDetails(REASONS.triggerHover, event))
      }
    }
    doc.addEventListener('mousemove', onMove)
    cleanupSafePolygon = () => {
      doc.removeEventListener('mousemove', onMove)
    }
  }

  onCleanup(() => {
    stopSafePolygonTracking()
    openTimer.clear()
    closeTimer.clear()
  })

  function scheduleOpen(delay: number, fn: () => void) {
    closeTimer.clear()
    openTimer.start(delay, fn)
  }

  function cancelPendingOpen() {
    openTimer.clear()
  }

  function scheduleClose(delay: number, fn: () => void) {
    openTimer.clear()
    closeTimer.start(delay, fn)
  }

  function cancelPendingClose() {
    closeTimer.clear()
  }

  function setOpen(nextOpen: boolean, eventDetails: TooltipRootChangeEventDetails) {
    if (nextOpen && untrack(disabled)) {
      return
    }
    if (nextOpen) {
      closeTimer.clear()
      stopSafePolygonTracking()
      setUnmountPrevented(false)
    } else {
      openTimer.clear()
      stopSafePolygonTracking()
    }

    const wasOpen = untrack(open)
    const internalDetails = eventDetails as InternalTooltipEventDetails

    if (nextOpen && wasOpen && eventDetails.trigger) {
      // Switching triggers while already open: notify controlled listeners so triggerId can update.
      untrack(() => props.onOpenChange?.(true, eventDetails))
      if (eventDetails.isCanceled) {
        return
      }
      setLastOpenChangeReason(eventDetails.reason)
      return
    }

    const committed = setOpenState(nextOpen, eventDetails)
    if (!committed) {
      return
    }

    setLastOpenChangeReason(eventDetails.reason)

    if (!nextOpen && internalDetails.isUnmountPrevented?.()) {
      setUnmountPrevented(true)
    }
  }

  function registerTrigger(entry: TooltipTriggerRegistration<Payload>): () => void {
    localTriggers.set(entry.id, entry)
    setTriggersVersion((v) => v + 1)
    return () => {
      if (localTriggers.get(entry.id) === entry) {
        localTriggers.delete(entry.id)
        setTriggersVersion((v) => v + 1)
      }
      // Cancel pending open or close if the active trigger unmounts.
      if (untrack(activeTriggerId) === entry.id) {
        openTimer.clear()
        if (untrack(open)) {
          setOpen(false, createTooltipChangeEventDetails(REASONS.none))
        }
      }
    }
  }

  // Close when disabled becomes true while open.
  createEffect(
    () => ({ isOpen: open(), isDisabled: disabled() }),
    ({ isOpen, isDisabled }) => {
      if (isOpen && isDisabled) {
        setOpen(false, createTooltipChangeEventDetails(REASONS.disabled))
      }
    },
  )

  // Coordinate with Tooltip.Provider delay group.
  if (providerCtx) {
    onCleanup(
      providerCtx.registerTooltip(rootId, () => {
        if (untrack(open)) {
          setInstantType('delay')
          setOpen(false, createTooltipChangeEventDetails(REASONS.none))
        }
      }),
    )
  }

  let prevOpenForProvider = untrack(open)
  createEffect(open, (isOpen) => {
    if (!isOpen) {
      stopSafePolygonTracking()
      openTimer.clear()
      closeTimer.clear()
    }
    if (!providerCtx) {
      prevOpenForProvider = isOpen
      return
    }
    if (isOpen && !prevOpenForProvider) {
      providerCtx.notifyOpen(rootId)
    } else if (!isOpen && prevOpenForProvider) {
      providerCtx.notifyClose(rootId)
    }
    prevOpenForProvider = isOpen
  })

  // Sync instantType with delay group instant phase.
  let previousInstantType: TooltipInstantType | null = null
  createEffect(
    () => ({
      status: transition.transitionStatus(),
      inInstantPhase: providerCtx?.isInstantPhase() ?? false,
      reason: lastOpenChangeReason(),
    }),
    ({ status, inInstantPhase, reason }) => {
      if (
        (status === 'ending' && reason === REASONS.none) ||
        (status !== 'ending' && inInstantPhase)
      ) {
        const current = untrack(instantType)
        if (current !== 'delay') {
          previousInstantType = current
        }
        setInstantType('delay')
      } else if (previousInstantType !== null) {
        setInstantType(previousInstantType)
        previousInstantType = null
      }
    },
  )

  // Sync triggerElement and payload when activeTriggerId changes or triggers register.
  let prevSyncedTriggerId: string | null = untrack(activeTriggerId)
  createEffect(
    () => ({
      id: activeTriggerId(),
      isOpen: open(),
      handle: props.handle,
      _version: triggersVersion(),
    }),
    ({ id, isOpen }) => {
      const prevId = prevSyncedTriggerId
      prevSyncedTriggerId = id
      if (id === undefined || id === null) {
        if (isOpen && prevId !== null) {
          setPayload(undefined)
        }
        return
      }
      const entry = findTrigger(id)
      if (!entry) {
        return
      }
      const el = untrack(entry.element)
      if (el) {
        setTriggerElement(el)
      }
      const triggerPayload = untrack(entry.payload)
      if (triggerPayload !== undefined) {
        setPayload(() => triggerPayload)
      }
    },
  )

  // Register overlay layer & Escape key dismissal.
  const layerEntry: OverlayStackEntry = {
    contentElement: popupElement,
    triggerElement,
  }

  createEffect(
    () => ({ isOpen: open(), popup: popupElement() }),
    ({ isOpen, popup }) => {
      if (!isOpen || !popup) {
        return
      }
      return untrack(() => pushOverlayLayer(layerEntry))
    },
  )

  createEffect(
    () => ({ isOpen: open(), isDisabled: disabled() }),
    ({ isOpen, isDisabled }) => {
      if (!isOpen || isDisabled) {
        return
      }
      const doc =
        untrack(popupElement)?.ownerDocument ?? untrack(triggerElement)?.ownerDocument ?? document
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') {
          return
        }
        if (untrack(popupElement) && !isTopOverlay(layerEntry)) {
          return
        }
        const details = createTooltipChangeEventDetails(REASONS.escapeKey, event)
        setInstantType('dismiss')
        setOpen(false, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      }
      doc.addEventListener('keydown', onKeyDown)
      return () => {
        doc.removeEventListener('keydown', onKeyDown)
      }
    },
  )

  // Imperative actionsRef.
  const actions: TooltipRootActions = {
    unmount() {
      setUnmountPrevented(false)
      if (!untrack(open)) {
        props.onOpenChangeComplete?.(false)
      }
    },
    close() {
      setOpen(false, createTooltipChangeEventDetails(REASONS.imperativeAction))
    },
  }

  createEffect(
    () => props.actionsRef,
    (refFn) => {
      refFn?.(actions)
    },
  )

  function openByTrigger(triggerId: string | null) {
    if (triggerId === null) {
      setActiveTriggerId(null)
      setTriggerElement(undefined)
      setOpen(true, createTooltipChangeEventDetails(REASONS.imperativeAction))
      return
    }
    const entry = findTrigger(triggerId)
    capturePreviousTriggerRect()
    setActiveTriggerId(triggerId)
    if (entry) {
      setTriggerElement(untrack(entry.element))
      const triggerPayload = untrack(entry.payload)
      setPayload(() => triggerPayload)
    } else {
      setTriggerElement(undefined)
    }
    setOpen(
      true,
      createTooltipChangeEventDetails(
        REASONS.imperativeAction,
        undefined,
        entry ? untrack(entry.element) : undefined,
      ),
    )
  }

  function openWithPayload(nextPayload: Payload) {
    setPayload(() => nextPayload)
    setOpen(true, createTooltipChangeEventDetails(REASONS.imperativeAction))
  }

  const contextValue: TooltipContextValue<Payload> = {
    rootId,
    open,
    mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    disabled,
    disableHoverablePopup,
    trackCursorAxis,
    instantType,
    setInstantType,
    lastOpenChangeReason,
    activeTriggerId,
    setActiveTriggerId,
    triggerElement,
    setTriggerElement,
    previousTriggerRect,
    capturePreviousTriggerRect,
    popupElement,
    setPopupElement,
    positionerElement,
    setPositionerElement,
    payload,
    setPayload: (val) => setPayload(() => val),
    closeDelay,
    setCloseDelay,
    closeOnClick,
    setCloseOnClick,
    cursorCoords,
    setCursorCoords,
    pointerOrigin,
    setPointerOrigin,
    side,
    setSide,
    align,
    setAlign,
    isPointerInPopup,
    setIsPointerInPopup,
    isPointerInTrigger,
    setIsPointerInTrigger,
    registerTrigger,
    setOpen,
    scheduleOpen,
    cancelPendingOpen,
    scheduleClose,
    cancelPendingClose,
    startSafePolygonTracking,
    stopSafePolygonTracking,
  }

  const rootAdapter = {
    context: contextValue,
    openByTrigger,
    openWithPayload,
    close: actions.close,
  }

  // Two-phase handle attachment (synchronous registration + effect-driven signal update).
  const initialHandle = untrack(() => props.handle)
  if (initialHandle) {
    initialHandle.registerRootSync(rootAdapter)
  }

  createEffect(
    () => props.handle,
    (handle) => {
      if (!handle) {
        return
      }
      return handle.attachRoot(rootAdapter)
    },
  )

  const renderChildren = (): JSX.Element => {
    const ch = props.children
    if (typeof ch === 'function') {
      return (ch as (arg: { payload: Payload | undefined }) => JSX.Element)({
        get payload() {
          return payload()
        },
      })
    }
    return ch
  }

  return (
    <TooltipRootProvider value={contextValue as unknown as TooltipContextValue}>
      {renderChildren()}
    </TooltipRootProvider>
  )
}

export namespace TooltipRoot {
  export type State = TooltipRootState
  export type Props<Payload = unknown> = TooltipRootProps<Payload>
  export type Actions = TooltipRootActions
  export type ChangeEventReason = TooltipRootChangeEventReason
  export type ChangeEventDetails = TooltipRootChangeEventDetails
}
