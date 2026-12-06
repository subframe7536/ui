import type { Coords } from '@floating-ui/dom'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, onCleanup, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { containsComposed } from '../../internals/overlay/dom'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import {
  isInsideOverlayLayer,
  isTopOverlay,
  pushOverlayLayer,
} from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { isPointerInSafeArea } from '../../internals/overlay/safe-polygon'
import { REASONS } from '../../internals/reasons'
import { createTimeout } from '../../internals/timeout-manager'
import { createTransitionStatus } from '../../internals/transition-status'
import type { Align, Side } from '../../internals/types'
import { createId } from '../../internals/utils'
import type { PreviewCardHandle } from '../store/PreviewCardHandle'
import { CLOSE_DELAY } from '../utils/constants'
import { createPreviewCardChangeEventDetails } from '../utils/event-details'
import type { InternalPreviewCardEventDetails } from '../utils/event-details'

import {
  PreviewCardRootProvider,
  useOptionalPreviewCardRootContext,
} from './PreviewCardRootContext'
import type {
  PreviewCardContextValue,
  PreviewCardInstantType,
  PreviewCardRootActions,
  PreviewCardRootChangeEventDetails,
  PreviewCardRootChangeEventReason,
  PreviewCardTriggerRegistration,
} from './PreviewCardRootContext'

export type {
  PreviewCardRootActions,
  PreviewCardRootChangeEventDetails,
  PreviewCardRootChangeEventReason,
}

export interface PreviewCardRootState {}

export interface PreviewCardRootProps<Payload = unknown> {
  /**
   * Whether the preview card is initially open.
   *
   * To render a controlled preview card, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Whether the preview card is currently open.
   */
  open?: boolean | undefined
  /**
   * Event handler called when the preview card is opened or closed.
   */
  onOpenChange?:
    | ((open: boolean, eventDetails: PreviewCardRootChangeEventDetails) => void)
    | undefined
  /**
   * Event handler called after any animations complete when the preview card is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * A callback ref to imperative actions.
   * - `unmount`: Ends the closing phase of the preview card after an externally controlled closing animation finishes.
   * Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the preview card completes closing on its own.
   * Whether it leaves the DOM is decided by `keepMounted` on the portal.
   * - `close`: Closes the preview card imperatively when called.
   */
  actionsRef?: ((actions: PreviewCardRootActions) => void) | undefined
  /**
   * A handle to associate the preview card with a trigger.
   * If specified, allows external triggers to control the card's open state.
   * Can be created with the `PreviewCard.createHandle()` method.
   */
  handle?: PreviewCardHandle<Payload> | undefined
  /**
   * The content of the preview card.
   * This can be a regular JSX node or a render function that receives the `payload` of the active trigger.
   */
  children?: JSX.Element | ((props: { payload: Payload | undefined }) => JSX.Element)
  /**
   * ID of the trigger that the preview card is associated with.
   * This is useful in conjunction with the `open` prop to create a controlled preview card.
   * There's no need to specify this prop when the preview card is uncontrolled (that is, when the `open` prop is not set).
   */
  triggerId?: string | null | undefined
  /**
   * ID of the trigger that the preview card is associated with.
   * This is useful in conjunction with the `defaultOpen` prop to create an initially open preview card.
   */
  defaultTriggerId?: string | null | undefined
}

/**
 * Groups all parts of the preview card.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardRoot<Payload = unknown>(
  props: PreviewCardRootProps<Payload>,
): JSX.Element {
  const parentCtx = useOptionalPreviewCardRootContext()
  const rootId = createId(undefined, 'preview-card-root')()

  const [open, setOpenState] = createControllableValue<boolean, PreviewCardRootChangeEventDetails>({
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

  const [instantType, setInstantType] = createSignal<PreviewCardInstantType>(undefined)
  const [lastOpenChangeReason, setLastOpenChangeReason] = createSignal<
    PreviewCardRootChangeEventReason | undefined
  >(undefined)
  const [activeTriggerIdState, setActiveTriggerIdState] = createSignal<string | null>(
    untrack(() => props.triggerId ?? props.defaultTriggerId ?? null),
  )
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [previousTriggerRect, setPreviousTriggerRect] = createSignal<DOMRect | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [positionerElement, setPositionerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [payloadState, setPayloadState] = createSignal<Payload | undefined>(undefined)
  const [triggerVersion, setTriggerVersion] = createSignal(0)
  const [closeDelay, setCloseDelay] = createSignal(CLOSE_DELAY)
  const [inlineRectCoords, setInlineRectCoords] = createSignal<Coords | undefined>(undefined)
  const [side, setSide] = createSignal<Side>('bottom')
  const [align, setAlign] = createSignal<Align>('center')

  // Imperative pointer/hover flags kept as plain booleans so synchronous event handlers
  // always observe the latest state immediately before SolidJS 2.0 flushes signal writes.
  let openedByHover = false
  let pointerInPopup = false
  let pointerInTrigger = false

  const openTimer = createTimeout()
  const closeTimer = createTimeout()

  const localTriggers = new Map<string, PreviewCardTriggerRegistration<Payload>>()
  const childRoots = new Set<PreviewCardContextValue>()

  const activeTriggerId = createMemo<string | null>(() =>
    props.triggerId !== undefined ? props.triggerId : activeTriggerIdState(),
  )

  function setActiveTriggerId(id: string | null) {
    setActiveTriggerIdState(id)
  }

  function findTrigger(triggerId: string): PreviewCardTriggerRegistration<Payload> | undefined {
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
      closeDelay: () => CLOSE_DELAY,
    }
  }

  // Derive payload reactively so controlled reopens moving to another trigger never flash `undefined`.
  const payload = createMemo<Payload | undefined>(() => {
    triggerVersion()
    const id = activeTriggerId()
    if (id !== undefined && id !== null) {
      const entry = findTrigger(id)
      if (entry) {
        return entry.payload()
      }
    }
    return payloadState()
  })

  function capturePreviousTriggerRect() {
    const el = untrack(triggerElement)
    if (el) {
      setPreviousTriggerRect(el.getBoundingClientRect())
    }
  }

  function isNodeInPopupSubtree(node: Node | null): boolean {
    if (!node) {
      return false
    }
    const popup = untrack(popupElement)
    const positioner = untrack(positionerElement)
    if (
      (popup && containsComposed(popup, node)) ||
      (positioner && containsComposed(positioner, node))
    ) {
      return true
    }
    for (const child of childRoots) {
      if (untrack(child.open) && child.isNodeInPopupSubtree(node)) {
        return true
      }
    }
    return false
  }

  function notifyAncestorPointerEnter() {
    if (parentCtx) {
      parentCtx.cancelPendingClose()
      parentCtx.stopSafePolygonTracking()
      parentCtx.notifyAncestorPointerEnter()
    }
  }

  function handleSubtreeMouseLeave(event: MouseEvent) {
    if (!untrack(open)) {
      return
    }
    const related = event.relatedTarget as Node | null
    const trigger = untrack(triggerElement)
    if (
      (trigger && related && containsComposed(trigger, related)) ||
      isNodeInPopupSubtree(related)
    ) {
      return
    }
    if (!openedByHover) {
      return
    }
    if (pointerInPopup || pointerInTrigger) {
      return
    }
    const delayMs = untrack(closeDelay)
    if (delayMs > 0) {
      scheduleClose(delayMs, () => {
        if (!pointerInPopup && !pointerInTrigger) {
          setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
        }
      })
    } else {
      setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
    }
    parentCtx?.handleSubtreeMouseLeave(event)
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
      if (
        (currentAnchor && target && containsComposed(currentAnchor, target)) ||
        isNodeInPopupSubtree(target)
      ) {
        stopSafePolygonTracking()
        return
      }
      const currentFloating = untrack(popupElement) ?? untrack(positionerElement)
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
          if (!pointerInPopup && !pointerInTrigger) {
            setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
          }
        })
      } else {
        setOpen(false, createPreviewCardChangeEventDetails(REASONS.triggerHover, event))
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

  function setOpen(nextOpen: boolean, eventDetails: PreviewCardRootChangeEventDetails) {
    if (nextOpen) {
      closeTimer.clear()
      stopSafePolygonTracking()
      setUnmountPrevented(false)
    } else {
      openTimer.clear()
      stopSafePolygonTracking()
    }

    const wasOpen = untrack(open)
    const internalDetails = eventDetails as InternalPreviewCardEventDetails

    if (nextOpen && wasOpen && eventDetails.trigger) {
      // Switching triggers while already open: notify controlled listeners so triggerId can update.
      untrack(() => props.onOpenChange?.(true, eventDetails))
      if (eventDetails.isCanceled) {
        return
      }
      setLastOpenChangeReason(eventDetails.reason)
      if (eventDetails.reason === REASONS.triggerHover) {
        openedByHover = true
      }
      return
    }

    const committed = setOpenState(nextOpen, eventDetails)
    if (!committed) {
      return
    }

    setLastOpenChangeReason(eventDetails.reason)

    if (nextOpen) {
      openedByHover = eventDetails.reason === REASONS.triggerHover
    } else {
      openedByHover = false
      setInlineRectCoords(undefined)
      if (internalDetails.isUnmountPrevented?.()) {
        setUnmountPrevented(true)
      }
    }
  }

  function registerTrigger(entry: PreviewCardTriggerRegistration<Payload>): () => void {
    localTriggers.set(entry.id, entry)
    setTriggerVersion((v) => v + 1)
    return () => {
      if (localTriggers.get(entry.id) === entry) {
        localTriggers.delete(entry.id)
      }
      // Cancel pending open or close if the active trigger unmounts.
      if (untrack(activeTriggerId) === entry.id) {
        openTimer.clear()
        if (untrack(open)) {
          setOpen(false, createPreviewCardChangeEventDetails(REASONS.none))
        }
      }
    }
  }

  function registerChild(child: PreviewCardContextValue): () => void {
    childRoots.add(child)
    return () => {
      childRoots.delete(child)
    }
  }

  // Sync triggerElement and payload when activeTriggerId changes.
  createEffect(
    () => ({ id: activeTriggerId(), isOpen: open(), handle: props.handle }),
    ({ id, isOpen }) => {
      if (id === undefined || id === null) {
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
        setPayloadState(() => triggerPayload)
      }
    },
  )

  // Clear inline hover coords, timers, and safe-polygon tracking when closed externally.
  createEffect(open, (isOpen) => {
    if (!isOpen) {
      stopSafePolygonTracking()
      openTimer.clear()
      closeTimer.clear()
      setInlineRectCoords(undefined)
      openedByHover = false
    }
  })

  // Register overlay layer, Escape key dismissal, and outside-press dismissal.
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

  createEffect(open, (isOpen) => {
    if (!isOpen) {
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
      const details = createPreviewCardChangeEventDetails(
        REASONS.escapeKey,
        event,
        untrack(triggerElement),
      )
      setInstantType('dismiss')
      setOpen(false, details)
      if (!details.isCanceled && !details.isPropagationAllowed) {
        event.stopPropagation()
      }
    }

    const outsidePress = createOutsidePressHandlers({
      isEnabled: () => untrack(open) && (!untrack(popupElement) || isTopOverlay(layerEntry)),
      isInside: (target) => {
        if (isNodeInPopupSubtree(target)) {
          return true
        }
        const trigger = untrack(triggerElement)
        if (trigger && containsComposed(trigger, target)) {
          return true
        }
        if (untrack(popupElement) && isInsideOverlayLayer(layerEntry, target)) {
          return true
        }
        return false
      },
      onPress(event) {
        const details = createPreviewCardChangeEventDetails(
          REASONS.outsidePress,
          event,
          untrack(triggerElement),
        )
        setInstantType('dismiss')
        setOpen(false, details)
      },
    })

    doc.addEventListener('keydown', onKeyDown)
    doc.addEventListener('pointerdown', outsidePress.pointerdown)
    doc.addEventListener('pointermove', outsidePress.pointermove)
    doc.addEventListener('pointerup', outsidePress.pointerup)
    doc.addEventListener('pointercancel', outsidePress.pointercancel)
    return () => {
      doc.removeEventListener('keydown', onKeyDown)
      doc.removeEventListener('pointerdown', outsidePress.pointerdown)
      doc.removeEventListener('pointermove', outsidePress.pointermove)
      doc.removeEventListener('pointerup', outsidePress.pointerup)
      doc.removeEventListener('pointercancel', outsidePress.pointercancel)
      outsidePress.dispose()
    }
  })

  // Imperative actionsRef.
  const actions: PreviewCardRootActions = {
    unmount() {
      setUnmountPrevented(false)
      if (!untrack(open)) {
        props.onOpenChangeComplete?.(false)
      }
    },
    close() {
      setOpen(false, createPreviewCardChangeEventDetails(REASONS.imperativeAction))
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
      setInlineRectCoords(undefined)
      setOpen(true, createPreviewCardChangeEventDetails(REASONS.imperativeAction))
      return
    }
    const entry = findTrigger(triggerId)
    capturePreviousTriggerRect()
    setActiveTriggerId(triggerId)
    setInlineRectCoords(undefined)
    if (entry) {
      setTriggerElement(untrack(entry.element))
      const triggerPayload = untrack(entry.payload)
      setPayloadState(() => triggerPayload)
    } else {
      setTriggerElement(undefined)
    }
    setOpen(
      true,
      createPreviewCardChangeEventDetails(
        REASONS.imperativeAction,
        undefined,
        entry ? untrack(entry.element) : undefined,
      ),
    )
  }

  function openWithPayload(nextPayload: Payload) {
    setPayloadState(() => nextPayload)
    setInlineRectCoords(undefined)
    setOpen(true, createPreviewCardChangeEventDetails(REASONS.imperativeAction))
  }

  const contextValue: PreviewCardContextValue<Payload> = {
    rootId,
    open,
    mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    instantType,
    setInstantType,
    lastOpenChangeReason,
    openedByTriggerHover: () => openedByHover,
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
    setPayload: (val) => setPayloadState(() => val),
    closeDelay,
    setCloseDelay,
    inlineRectCoords,
    setInlineRectCoords,
    side,
    setSide,
    align,
    setAlign,
    isPointerInPopup: () => pointerInPopup,
    setIsPointerInPopup: (inside) => {
      pointerInPopup = inside
    },
    isPointerInTrigger: () => pointerInTrigger,
    setIsPointerInTrigger: (inside) => {
      pointerInTrigger = inside
    },
    registerTrigger,
    registerChild,
    isNodeInPopupSubtree,
    notifyAncestorPointerEnter,
    handleSubtreeMouseLeave,
    setOpen,
    scheduleOpen,
    cancelPendingOpen,
    scheduleClose,
    cancelPendingClose,
    startSafePolygonTracking,
    stopSafePolygonTracking,
  }

  // Register with parent PreviewCardRoot if nested.
  createEffect(
    () => parentCtx,
    (parent) => {
      if (!parent) {
        return
      }
      return parent.registerChild(contextValue as unknown as PreviewCardContextValue)
    },
  )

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
      return untrack(() =>
        (ch as (arg: { payload: Payload | undefined }) => JSX.Element)({
          get payload() {
            return payload()
          },
        }),
      )
    }
    return ch
  }

  return (
    <PreviewCardRootProvider value={contextValue as unknown as PreviewCardContextValue}>
      {renderChildren()}
    </PreviewCardRootProvider>
  )
}

export namespace PreviewCardRoot {
  export type State = PreviewCardRootState
  export type Props<Payload = unknown> = PreviewCardRootProps<Payload>
  export type Actions = PreviewCardRootActions
  export type ChangeEventReason = PreviewCardRootChangeEventReason
  export type ChangeEventDetails = PreviewCardRootChangeEventDetails
}
