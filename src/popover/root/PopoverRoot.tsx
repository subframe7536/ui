import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, onCleanup, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { acquireAriaHideOutside } from '../../internals/overlay/aria-hide'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { isPointerInSafeArea } from '../../internals/overlay/safe-polygon'
import type { Point } from '../../internals/overlay/safe-polygon'
import { acquireBodyScrollLock } from '../../internals/overlay/scroll-lock'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import type { PopoverHandle } from '../store/PopoverHandle'

import { PopoverProvider } from './PopoverRootContext'
import type {
  PopoverContextValue,
  PopoverHoverConfig,
  PopoverInstantType,
  PopoverRootActions,
  PopoverRootChangeEventDetails,
  PopoverRootChangeEventReason,
  PopoverTriggerRegistration,
} from './PopoverRootContext'

export type { PopoverRootActions, PopoverRootChangeEventDetails, PopoverRootChangeEventReason }

export interface PopoverRootState {}

export interface PopoverRootProps<Payload = unknown> {
  /**
   * Whether the popover is initially open.
   *
   * To render a controlled popover, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Whether the popover is currently open.
   */
  open?: boolean | undefined
  /**
   * Event handler called when the popover is opened or closed.
   */
  onOpenChange?: ((open: boolean, eventDetails: PopoverRootChangeEventDetails) => void) | undefined
  /**
   * Event handler called after any animations complete when the popover is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * A callback ref to imperative actions.
   * - `unmount`: Ends the closing phase of the popover after an externally controlled closing animation finishes.
   * Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the popover completes closing on its own.
   * - `close`: Closes the popover imperatively when called.
   */
  actionsRef?: ((actions: PopoverRootActions) => void) | undefined
  /**
   * Determines if the popover enters a modal state when open.
   * - `true`: user interaction is limited to the popover: document page scroll is locked, and pointer interactions on outside elements are disabled.
   * - `false`: user interaction with the rest of the document is allowed.
   * - `'trap-focus'`: focus is trapped inside the popover, but document page scroll is not locked and pointer interactions outside of it remain enabled.
   * @default false
   */
  modal?: boolean | 'trap-focus' | undefined
  /**
   * ID of the trigger that the popover is associated with.
   * This is useful in conjunction with the `open` prop to create a controlled popover.
   */
  triggerId?: string | null | undefined
  /**
   * ID of the trigger that the popover is associated with.
   * This is useful in conjunction with the `defaultOpen` prop to create an initially open popover.
   */
  defaultTriggerId?: string | null | undefined
  /**
   * A handle to associate the popover with a trigger.
   * If specified, allows external triggers to control the popover's open state.
   */
  handle?: PopoverHandle<Payload> | undefined
  /**
   * The content of the popover.
   * This can be a regular JSX node or a render function that receives `{ payload }` of the active trigger.
   */
  children?: JSX.Element | ((props: { payload: Payload | undefined }) => JSX.Element)
}

/**
 * Groups all parts of the popover.
 * Doesn't render its own HTML element.
 */
export function PopoverRoot<Payload = unknown>(props: PopoverRootProps<Payload>): JSX.Element {
  const modal = createMemo(() => props.modal ?? false)

  const [open, setOpenState] = createControllableValue<boolean, PopoverRootChangeEventDetails>({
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

  const defaultPopupId = createId(undefined, 'popover-popup')
  const [popupId, setPopupId] = createSignal(defaultPopupId())
  const [titleId, setTitleId] = createSignal<string | undefined>(undefined)
  const [descriptionId, setDescriptionId] = createSignal<string | undefined>(undefined)
  const [triggerElement, setTriggerElementState] = createSignal<HTMLElement | undefined>(undefined)
  const [activationDirection, setActivationDirection] = createSignal<string | undefined>(undefined)

  function setTriggerElement(nextEl: HTMLElement | undefined) {
    const prevEl = untrack(triggerElement)
    if (untrack(open) && prevEl && nextEl && prevEl !== nextEl) {
      const prevRect = prevEl.getBoundingClientRect()
      const nextRect = nextEl.getBoundingClientRect()
      const dx = nextRect.left - prevRect.left
      const dy = nextRect.top - prevRect.top
      const parts: Array<string> = []
      if (dx > 0) {
        parts.push('right')
      } else if (dx < 0) {
        parts.push('left')
      }
      if (dy > 0) {
        parts.push('down')
      } else if (dy < 0) {
        parts.push('up')
      }
      setActivationDirection(parts.length > 0 ? parts.join(' ') : undefined)
    }
    setTriggerElementState(nextEl)
  }
  const [activeTriggerId, setActiveTriggerIdState] = createSignal<string | null>(
    untrack(() => props.triggerId ?? props.defaultTriggerId ?? null),
  )
  const [payload, setPayload] = createSignal<Payload | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [side, setSide] = createSignal<Side>('bottom')
  const [align, setAlign] = createSignal<Align>('center')
  const [openReason, setOpenReason] = createSignal<PopoverRootChangeEventReason | undefined>(
    undefined,
  )
  const [instantType, setInstantType] = createSignal<PopoverInstantType>(undefined)
  const [closePartCount, setClosePartCount] = createSignal(0)
  const [activeHoverConfig, setActiveHoverConfig] = createSignal<PopoverHoverConfig>({
    openOnHover: false,
    closeDelay: 0,
  })
  const [stickIfOpen, setStickIfOpen] = createSignal(false)

  const localTriggers = new Map<string, PopoverTriggerRegistration<Payload>>()

  const resolvedActiveTriggerId = createMemo<string | null>(() =>
    props.triggerId !== undefined ? props.triggerId : activeTriggerId(),
  )

  const hasClosePart = createMemo(() => closePartCount() > 0)

  function registerClosePart(): () => void {
    setClosePartCount((count) => count + 1)
    return () => {
      setClosePartCount((count) => Math.max(0, count - 1))
    }
  }

  function setActiveTriggerId(id: string | null) {
    setActiveTriggerIdState(id)
  }

  function findTrigger(triggerId: string): PopoverTriggerRegistration<Payload> | undefined {
    const local = localTriggers.get(triggerId)
    if (local) {
      return local
    }
    return untrack(() => props.handle)?.getTrigger(triggerId)
  }

  function registerTrigger(entry: PopoverTriggerRegistration<Payload>): () => void {
    localTriggers.set(entry.id, entry)
    return () => {
      if (localTriggers.get(entry.id) === entry) {
        localTriggers.delete(entry.id)
      }
    }
  }

  const layerEntry: OverlayStackEntry = {
    contentElement: () => untrack(popupElement),
    triggerElement: () => untrack(triggerElement),
  }

  // Hover & safe-polygon timers
  let openTimer: ReturnType<typeof setTimeout> | undefined
  let closeTimer: ReturnType<typeof setTimeout> | undefined
  let releaseSafePolygonListener: (() => void) | undefined

  function clearOpenTimer() {
    if (openTimer !== undefined) {
      clearTimeout(openTimer)
      openTimer = undefined
    }
  }

  function clearCloseTimer() {
    if (closeTimer !== undefined) {
      clearTimeout(closeTimer)
      closeTimer = undefined
    }
  }

  function clearSafePolygonListener() {
    if (releaseSafePolygonListener) {
      releaseSafePolygonListener()
      releaseSafePolygonListener = undefined
    }
  }

  function cancelHoverClose() {
    clearCloseTimer()
    clearSafePolygonListener()
  }

  function cancelHoverTimers() {
    clearOpenTimer()
    clearCloseTimer()
    clearSafePolygonListener()
  }

  onCleanup(() => {
    cancelHoverTimers()
  })

  createEffect(open, (isOpen) => {
    if (!isOpen) {
      cancelHoverTimers()
      setStickIfOpen(false)
      setActivationDirection(undefined)
    } else {
      setUnmountPrevented(false)
    }
  })

  createEffect(
    () => ({ isOpen: open(), popup: popupElement() }),
    ({ isOpen, popup }) => {
      if (!isOpen || !popup) {
        return
      }
      return pushOverlayLayer(layerEntry)
    },
  )

  createEffect(
    () => ({
      isOpen: open(),
      isTrueModalNonHover: modal() === true && openReason() !== REASONS.triggerHover,
      popup: popupElement(),
    }),
    ({ isOpen, isTrueModalNonHover, popup }) => {
      if (!isOpen || !isTrueModalNonHover || !popup) {
        return
      }
      const releaseScroll = acquireBodyScrollLock(popup)
      const releaseAria = acquireAriaHideOutside(popup)
      return () => {
        releaseAria()
        releaseScroll()
      }
    },
  )

  // Keep triggerElement and payload in sync with the active trigger when opened via triggerId.
  createEffect(
    () => ({ id: resolvedActiveTriggerId(), handle: props.handle }),
    ({ id }) => {
      if (!id) {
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

  const preventUnmountFlag = new WeakSet<PopoverRootChangeEventDetails>()

  function createEventDetails(
    reason: PopoverRootChangeEventReason,
    event?: Event,
    trigger?: Element,
  ): PopoverRootChangeEventDetails {
    const details = createChangeEventDetails(reason, event as never, trigger, {
      preventUnmountOnClose() {
        preventUnmountFlag.add(details)
      },
    })
    return details
  }

  function setOpen(nextOpen: boolean, eventDetails: PopoverRootChangeEventDetails) {
    const didChange = setOpenState(nextOpen, eventDetails)
    if (!didChange && nextOpen && untrack(open) && untrack(() => props.open) !== undefined) {
      untrack(() => props.onOpenChange?.(nextOpen, eventDetails))
    }
    if (!eventDetails.isCanceled) {
      setOpenReason(eventDetails.reason)
      if (!nextOpen && preventUnmountFlag.has(eventDetails)) {
        setUnmountPrevented(true)
      }
      if (nextOpen) {
        setUnmountPrevented(false)
        setInstantType(eventDetails.reason === REASONS.triggerPress ? undefined : undefined)
      } else if (eventDetails.reason === REASONS.escapeKey) {
        setInstantType('dismiss')
      } else {
        setInstantType(undefined)
      }
    }
  }

  function scheduleHoverOpen(
    triggerId: string,
    triggerEl: HTMLElement,
    triggerPayload: Payload | undefined,
    hoverConfig: PopoverHoverConfig,
    delay: number,
    event: MouseEvent,
  ) {
    cancelHoverClose()
    clearOpenTimer()

    const commitOpen = () => {
      openTimer = undefined
      setActiveTriggerId(triggerId)
      setTriggerElement(triggerEl)
      setActiveHoverConfig(hoverConfig)
      if (triggerPayload !== undefined) {
        setPayload(() => triggerPayload)
      }
      setStickIfOpen(true)
      setOpen(true, createEventDetails(REASONS.triggerHover, event, triggerEl))
    }

    if (delay <= 0) {
      commitOpen()
    } else {
      openTimer = setTimeout(commitOpen, delay)
    }
  }

  function startHoverCloseTimer(delay: number, event?: MouseEvent) {
    clearCloseTimer()
    const commitClose = () => {
      closeTimer = undefined
      if (!untrack(open) || untrack(openReason) !== REASONS.triggerHover) {
        return
      }
      setOpen(false, createEventDetails(REASONS.triggerHover, event, untrack(triggerElement)))
    }

    if (delay <= 0) {
      commitClose()
    } else {
      closeTimer = setTimeout(commitClose, delay)
    }
  }

  function scheduleHoverClose(delay: number, event?: MouseEvent, leaveOrigin?: Point) {
    clearOpenTimer()
    if (!untrack(open) || untrack(openReason) !== REASONS.triggerHover) {
      return
    }

    const triggerEl = untrack(triggerElement)
    const popupEl = untrack(popupElement)

    if (leaveOrigin && triggerEl && popupEl) {
      clearSafePolygonListener()
      const doc = triggerEl.ownerDocument
      releaseSafePolygonListener = attachEventListener(doc, 'mousemove', (moveEvent) => {
        const target = moveEvent.target
        if (
          isNode(target) &&
          (containsComposed(triggerEl, target) || containsComposed(popupEl, target))
        ) {
          cancelHoverClose()
          return
        }

        const inSafeArea = isPointerInSafeArea(
          moveEvent,
          untrack(side),
          triggerEl,
          popupEl,
          leaveOrigin,
        )
        if (!inSafeArea) {
          clearSafePolygonListener()
          startHoverCloseTimer(delay, moveEvent)
        }
      })
      return
    }

    startHoverCloseTimer(delay, event)
  }

  function openByTrigger(triggerId: string | null) {
    if (triggerId === null) {
      setActiveTriggerId(null)
      setTriggerElement(undefined)
      setOpen(true, createEventDetails(REASONS.imperativeAction))
      return
    }
    const entry = findTrigger(triggerId)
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
      createEventDetails(
        REASONS.imperativeAction,
        undefined,
        entry ? untrack(entry.element) : undefined,
      ),
    )
  }

  function openWithPayload(nextPayload: Payload) {
    setActiveTriggerId(null)
    setTriggerElement(undefined)
    setPayload(() => nextPayload)
    setOpen(true, createEventDetails(REASONS.imperativeAction))
  }

  function closeImperatively() {
    setOpen(false, createEventDetails(REASONS.imperativeAction))
  }

  function unmountImperatively() {
    setUnmountPrevented(false)
    if (!untrack(open)) {
      props.onOpenChangeComplete?.(false)
    }
  }

  // oxlint-disable-next-line subf/solid-reactivity -- one-time read during setup; the prop is not expected to change
  if (props.actionsRef) {
    untrack(() =>
      props.actionsRef?.({
        close: closeImperatively,
        unmount: unmountImperatively,
      }),
    )
  }

  const contextValue: PopoverContextValue<Payload> = {
    open,
    mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    modal,
    openReason,
    instantType,
    activationDirection,
    setInstantType,
    popupId,
    setPopupId,
    titleId,
    setTitleId,
    descriptionId,
    setDescriptionId,
    triggerElement,
    setTriggerElement,
    activeTriggerId: resolvedActiveTriggerId,
    setActiveTriggerId,
    payload,
    setPayload: (nextPayload: Payload | undefined) => setPayload(() => nextPayload),
    registerTrigger,
    popupElement,
    setPopupElement,
    positionerElement,
    setPositionerElement,
    side,
    setSide,
    align,
    setAlign,
    hasClosePart,
    registerClosePart,
    setOpen,
    createEventDetails,
    layerEntry,
    activeHoverConfig,
    setActiveHoverConfig,
    stickIfOpen,
    setStickIfOpen,
    scheduleHoverOpen,
    scheduleHoverClose,
    cancelHoverTimers,
    cancelHoverClose,
  }

  const rootAdapter = {
    context: contextValue,
    openByTrigger,
    openWithPayload,
    close: closeImperatively,
  }

  untrack(() => props.handle)?.registerRootSync(rootAdapter)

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
      return (ch as (p: { payload: Payload | undefined }) => JSX.Element)({
        get payload() {
          return payload()
        },
      })
    }
    return ch
  }

  return <PopoverProvider value={contextValue}>{renderChildren()}</PopoverProvider>
}

export namespace PopoverRoot {
  export type State = PopoverRootState
  export type Props<Payload = unknown> = PopoverRootProps<Payload>
  export type Actions = PopoverRootActions
  export type ChangeEventReason = PopoverRootChangeEventReason
  export type ChangeEventDetails = PopoverRootChangeEventDetails
}
