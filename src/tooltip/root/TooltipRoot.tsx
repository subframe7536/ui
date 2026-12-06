import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, onCleanup, untrack } from 'solid-js'

import {
  createOverlayChangeEventDetails,
  createOverlayDismissal,
} from '../../internals/overlay/dismissal'
import { createHoverController } from '../../internals/overlay/hover'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { createDetachedOverlayRoot } from '../../internals/overlay/root-state'
import { REASONS } from '../../internals/reasons'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalTooltipProviderContext } from '../provider/TooltipProviderContext'
import type { TooltipHandle } from '../store/TooltipHandle'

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

  const [instantType, setInstantType] = createSignal<TooltipInstantType>(undefined)
  const [previousTriggerRect, setPreviousTriggerRect] = createSignal<DOMRect | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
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

  const hover = createHoverController()

  const root = createDetachedOverlayRoot<
    Payload,
    TooltipRootChangeEventReason,
    TooltipTriggerRegistration<Payload>
  >({
    open: () => props.open,
    defaultOpen: () => props.defaultOpen,
    triggerId: () => props.triggerId,
    defaultTriggerId: () => props.defaultTriggerId,
    disabled,
    handle: () => props.handle,
    actionsRef: () => props.actionsRef,
    resetTriggerOnOpenWithPayload: false,
    clearPayloadOnTriggerNull: true,
    notifyOnTriggerSwitchWhileOpen: true,
    onOpenChange: (nextOpen, eventDetails) => props.onOpenChange?.(nextOpen, eventDetails),
    onOpenChangeComplete: (nextOpen) => props.onOpenChangeComplete?.(nextOpen),
    mapHandleTrigger: (handleTrigger) => ({
      id: handleTrigger.id,
      element: handleTrigger.element,
      payload: handleTrigger.payload,
      closeOnClick: () => true,
      closeDelay: () => 0,
    }),
    onOpenWillCommit(nextOpen) {
      if (nextOpen) {
        hover.cancelClose()
      } else {
        hover.cancelOpen()
        hover.stopSafePolygon()
      }
    },
    onTriggerUnmount(entry, activeId, isOpen) {
      if (activeId === entry.id) {
        hover.cancelOpen()
        if (isOpen) {
          root.setOpen(false, createOverlayChangeEventDetails(REASONS.none))
        }
      }
    },
    onBeforeImperativeOpen: capturePreviousTriggerRect,
  })

  const {
    open,
    mounted,
    transitionStatus,
    transition,
    lastOpenChangeReason,
    activeTriggerId,
    setActiveTriggerId,
    triggerElement,
    setTriggerElement,
    payload,
    setPayload,
    registerTrigger,
    setOpen,
  } = root

  function capturePreviousTriggerRect() {
    const el = untrack(triggerElement)
    if (el) {
      setPreviousTriggerRect(el.getBoundingClientRect())
    }
  }

  function scheduleOpen(delay: number, fn: () => void) {
    hover.scheduleOpen(delay, fn)
  }

  function cancelPendingOpen() {
    hover.cancelOpen()
  }

  function scheduleClose(delay: number, fn: () => void) {
    hover.scheduleClose(delay, fn)
  }

  function cancelPendingClose() {
    hover.cancelClose()
  }

  function stopSafePolygonTracking() {
    hover.stopSafePolygon()
  }

  function startSafePolygonTracking(origin: readonly [number, number], closeDelayMs: number) {
    hover.startSafePolygon({
      origin,
      isActive: () => untrack(open),
      getAnchor: () => untrack(triggerElement),
      getFloating: () => untrack(popupElement) ?? untrack(positionerElement),
      getSide: () => untrack(side),
      onExitSafeArea(event) {
        if (closeDelayMs > 0) {
          scheduleClose(closeDelayMs, () => {
            if (!untrack(isPointerInPopup) && !untrack(isPointerInTrigger)) {
              setOpen(false, createOverlayChangeEventDetails(REASONS.triggerHover, event))
            }
          })
        } else {
          setOpen(false, createOverlayChangeEventDetails(REASONS.triggerHover, event))
        }
      },
    })
  }

  // Close when disabled becomes true while open.
  createEffect(
    () => ({ isOpen: open(), isDisabled: disabled() }),
    ({ isOpen, isDisabled }) => {
      if (isOpen && isDisabled) {
        setOpen(false, createOverlayChangeEventDetails(REASONS.disabled))
      }
    },
  )

  // Coordinate with Tooltip.Provider delay group.
  if (providerCtx) {
    onCleanup(
      providerCtx.registerTooltip(rootId, () => {
        if (untrack(open)) {
          setInstantType('delay')
          setOpen(false, createOverlayChangeEventDetails(REASONS.none))
        }
      }),
    )
  }

  let prevOpenForProvider = untrack(open)
  createEffect(open, (isOpen) => {
    if (!isOpen) {
      hover.clearAll()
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
      status: transitionStatus(),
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

  // Register overlay layer & Escape key dismissal.
  const layerEntry: OverlayStackEntry = {
    contentElement: popupElement,
    triggerElement,
  }

  createOverlayDismissal<TooltipRootChangeEventReason>({
    open,
    enabled: () => !disabled(),
    layerEntry,
    registerLayer: () => Boolean(popupElement()),
    outsidePress: false,
    createDetails: (reason, event) => createOverlayChangeEventDetails(reason, event),
    onDismiss(_reason, _event, details) {
      setInstantType('dismiss')
      setOpen(false, details)
    },
  })

  const contextValue: TooltipContextValue<Payload> = {
    rootId,
    open,
    mounted,
    transitionStatus,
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
    setPayload,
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

  root.registerHandle(contextValue)

  return (
    <TooltipRootProvider value={contextValue as unknown as TooltipContextValue}>
      {root.renderChildren(props.children)}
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
