import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { acquireAriaHideOutside } from '../../internals/overlay/aria-hide'
import { createOverlayChangeEventDetails } from '../../internals/overlay/dismissal'
import { containsComposed } from '../../internals/overlay/dom'
import { useOverlayHandle } from '../../internals/overlay/handle'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { acquireBodyScrollLock } from '../../internals/overlay/scroll-lock'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import { createId } from '../../internals/utils'
import type { DialogHandle } from '../store/DialogHandle'

import { DialogProvider, useOptionalDialogContext } from './DialogRootContext'
import type {
  DialogContextValue,
  DialogRootActions,
  DialogRootChangeEventDetails,
  DialogRootChangeEventReason,
  DialogTriggerRegistration,
} from './DialogRootContext'

export type { DialogRootActions, DialogRootChangeEventDetails, DialogRootChangeEventReason }

export interface DialogRootState {}

export interface DialogRootProps<Payload = unknown> {
  /**
   * Whether the dialog is currently open.
   */
  open?: boolean | undefined
  /**
   * Whether the dialog is initially open.
   *
   * To render a controlled dialog, use the `open` prop instead.
   * @default false
   */
  defaultOpen?: boolean | undefined
  /**
   * Event handler called when the dialog is opened or closed.
   */
  onOpenChange?: ((open: boolean, eventDetails: DialogRootChangeEventDetails) => void) | undefined
  /**
   * Event handler called after any animations complete when the dialog is opened or closed.
   */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  /**
   * Determines if the dialog enters a modal state when open.
   * - `true`: user interaction is limited to just the dialog: document page scroll is locked, and pointer interactions on outside elements are disabled.
   * - `false`: user interaction with the rest of the document is allowed.
   * - `'trap-focus'`: focus is trapped inside the dialog, but document page scroll is not locked and pointer interactions outside of it remain enabled.
   * @default true
   */
  modal?: boolean | 'trap-focus' | undefined
  /**
   * Determines whether the dialog should close on outside clicks.
   * @default false
   */
  disablePointerDismissal?: boolean | undefined
  /**
   * The ARIA role of the dialog popup.
   * @default 'dialog'
   */
  role?: 'dialog' | 'alertdialog' | undefined
  /**
   * A handle to associate the dialog with detached triggers and control it imperatively.
   */
  handle?: DialogHandle<Payload> | undefined
  /**
   * ID of the trigger that is paired with the dialog.
   */
  triggerId?: string | null | undefined
  /**
   * ID of the trigger that is initially paired with the dialog.
   */
  defaultTriggerId?: string | null | undefined
  /**
   * A callback ref to imperative actions.
   * When specified, the dialog can be closed imperatively.
   */
  actionsRef?: ((actions: DialogRootActions) => void) | undefined
  /**
   * Dialog content, or a render function receiving `{ payload }`.
   */
  children?: JSX.Element | ((props: { payload: Payload | undefined }) => JSX.Element)
}

/**
 * Groups all parts of the dialog.
 * Doesn't render its own HTML element.
 */
export function DialogRoot<Payload = unknown>(props: DialogRootProps<Payload>): JSX.Element {
  const parentDialog = useOptionalDialogContext()
  const modal = createMemo(() => props.modal ?? true)
  const disablePointerDismissal = createMemo(() => props.disablePointerDismissal ?? false)
  const role = createMemo(() => props.role ?? 'dialog')

  const [unmountPrevented, setUnmountPrevented] = createSignal(false)

  const [open, setOpenState] = createControllableValue<boolean, DialogRootChangeEventDetails>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
    onChange(nextOpen, eventDetails) {
      if (nextOpen) {
        setUnmountPrevented(false)
        if (parentDialog && eventDetails.event) {
          parentDialog.notifyDescendantOpenEvent(eventDetails.event)
        }
      }
      props.onOpenChange?.(nextOpen, eventDetails)
      if (!nextOpen && !eventDetails.isCanceled && eventDetails.isUnmountPrevented?.()) {
        setUnmountPrevented(true)
      }
    },
  })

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

  const defaultPopupId = createId(undefined, 'dialog-popup')
  const [popupId, setPopupId] = createSignal(untrack(defaultPopupId))
  const [titleId, setTitleId] = createSignal<string | undefined>(undefined)
  const [descriptionId, setDescriptionId] = createSignal<string | undefined>(undefined)
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [activeTriggerId, setActiveTriggerIdState] = createSignal<string | null>(
    untrack(() => props.triggerId ?? props.defaultTriggerId ?? null),
  )
  const [payload, setPayload] = createSignal<Payload | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [backdropElement, setBackdropElement] = createSignal<HTMLElement | undefined>(undefined)
  const [nestedOpenDialogCount, setNestedOpenDialogCount] = createSignal(0)

  const localTriggers = new Map<string, DialogTriggerRegistration<Payload>>()
  const [localTriggersVersion, setLocalTriggersVersion] = createSignal(0)

  const resolvedActiveTriggerId = createMemo<string | null>(() =>
    props.triggerId !== undefined ? props.triggerId : activeTriggerId(),
  )

  function setActiveTriggerId(id: string | null) {
    setActiveTriggerIdState(id)
  }

  function findTrigger(triggerId: string): DialogTriggerRegistration<Payload> | undefined {
    const local = localTriggers.get(triggerId)
    if (local) {
      return local
    }
    return untrack(() => props.handle)?.getTrigger(triggerId)
  }

  const suppressedOutsideClickEvents = new WeakSet<Event>()

  function notifyDescendantOpenEvent(event: Event): void {
    suppressedOutsideClickEvents.add(event)
    parentDialog?.notifyDescendantOpenEvent(event)
  }

  function isSuppressedOutsideClick(event: Event): boolean {
    return suppressedOutsideClickEvents.has(event)
  }

  function hasMatchingTrigger(target: Node): boolean {
    for (const entry of localTriggers.values()) {
      const el = entry.element()
      if (el && containsComposed(el, target)) {
        return true
      }
    }
    return (
      untrack(() => props.handle)?.hasMatchingTrigger((el) => containsComposed(el, target)) ?? false
    )
  }

  function registerTrigger(entry: DialogTriggerRegistration<Payload>): () => void {
    localTriggers.set(entry.id, entry)
    setLocalTriggersVersion((v) => v + 1)
    return () => {
      if (localTriggers.get(entry.id) === entry) {
        localTriggers.delete(entry.id)
        setLocalTriggersVersion((v) => v + 1)
      }
    }
  }

  const nested = createMemo(() => parentDialog !== undefined)

  const layerEntry: OverlayStackEntry = {
    contentElement: popupElement,
    triggerElement,
  }

  function registerNestedOpen(): () => void {
    setNestedOpenDialogCount((count) => count + 1)
    return () => {
      setNestedOpenDialogCount((count) => Math.max(0, count - 1))
    }
  }

  if (parentDialog) {
    createEffect(open, (isOpen) => {
      if (!isOpen) {
        return
      }
      return parentDialog.registerNestedOpen()
    })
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
    () => ({ isOpen: open(), isFullModal: modal() === true, popup: popupElement() }),
    ({ isOpen, isFullModal, popup }) => {
      if (!isOpen || !isFullModal || !popup) {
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
    () => {
      const handle = props.handle
      return {
        id: resolvedActiveTriggerId(),
        handle,
        triggersVersion: handle?.triggersVersion(),
        localVersion: localTriggersVersion(),
      }
    },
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

  function setOpen(nextOpen: boolean, eventDetails: DialogRootChangeEventDetails) {
    setOpenState(nextOpen, eventDetails)
  }

  function openByTrigger(triggerId: string | null) {
    if (triggerId === null) {
      setActiveTriggerId(null)
      setTriggerElement(undefined)
      setOpen(true, createOverlayChangeEventDetails(REASONS.imperativeAction))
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
      createOverlayChangeEventDetails(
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
    setOpen(true, createOverlayChangeEventDetails(REASONS.imperativeAction))
  }

  function closeImperatively() {
    setOpen(false, createOverlayChangeEventDetails(REASONS.imperativeAction))
  }

  function unmountImperatively() {
    const wasPrevented = untrack(unmountPrevented)
    if (wasPrevented) {
      setUnmountPrevented(false)
    }
    if (untrack(open)) {
      closeImperatively()
    } else if (wasPrevented) {
      props.onOpenChangeComplete?.(false)
    }
  }

  const actions: DialogRootActions = {
    close: closeImperatively,
    unmount: unmountImperatively,
  }

  createEffect(
    () => props.actionsRef,
    (refFn) => {
      if (refFn) {
        untrack(() => refFn(actions))
      }
    },
  )

  const contextValue: DialogContextValue<Payload> = {
    open,
    mounted,
    transitionStatus: transition.transitionStatus,
    transition,
    modal,
    disablePointerDismissal,
    role,
    nested,
    nestedOpenDialogCount,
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
    backdropElement,
    setBackdropElement,
    setOpen,
    registerNestedOpen,
    hasMatchingTrigger,
    isSuppressedOutsideClick,
    notifyDescendantOpenEvent,
    layerEntry,
  }

  const rootAdapter = {
    context: contextValue,
    openByTrigger,
    openWithPayload,
    close: closeImperatively,
  }

  useOverlayHandle(() => props.handle, rootAdapter)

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

  return <DialogProvider value={contextValue}>{renderChildren()}</DialogProvider>
}

export namespace DialogRoot {
  export type State = DialogRootState
  export type Props<Payload = unknown> = DialogRootProps<Payload>
  export type Actions = DialogRootActions
  export type ChangeEventReason = DialogRootChangeEventReason
  export type ChangeEventDetails = DialogRootChangeEventDetails
}
