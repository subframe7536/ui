import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createChangeEventDetails } from '../../internals/event-details'
import { acquireAriaHideOutside } from '../../internals/overlay/aria-hide'
import { pushOverlayLayer } from '../../internals/overlay/overlay-stack'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import { acquireBodyScrollLock } from '../../internals/overlay/scroll-lock'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import { createId } from '../../internals/utils'

import { DialogProvider, useOptionalDialogContext } from './DialogRootContext'
import type {
  DialogContextValue,
  DialogRootActions,
  DialogRootChangeEventDetails,
  DialogRootChangeEventReason,
} from './DialogRootContext'

export type {
  DialogRootActions,
  DialogRootChangeEventDetails,
  DialogRootChangeEventReason,
}

export interface DialogRootState {}

export interface DialogRootProps {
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
   * A callback ref to imperative actions.
   * When specified, the dialog can be closed imperatively.
   */
  actionsRef?: ((actions: DialogRootActions) => void) | undefined
  children?: JSX.Element
}

/**
 * Groups all parts of the dialog.
 * Doesn't render its own HTML element.
 */
export function DialogRoot(props: DialogRootProps): JSX.Element {
  const parentDialog = useOptionalDialogContext()
  const modal = createMemo(() => props.modal ?? true)
  const disablePointerDismissal = createMemo(() => props.disablePointerDismissal ?? false)
  const role = createMemo(() => props.role ?? 'dialog')

  const [open, setOpenState] = createControllableValue<boolean, DialogRootChangeEventDetails>({
    value: () => props.open,
    defaultValue: () => props.defaultOpen ?? false,
    onChange(nextOpen, eventDetails) {
      props.onOpenChange?.(nextOpen, eventDetails)
    },
  })

  const transition = createTransitionStatus({
    open,
    onOpenChangeComplete(nextOpen) {
      props.onOpenChangeComplete?.(nextOpen)
    },
  })

  const defaultPopupId = createId(undefined, 'dialog-popup')
  const [popupId, setPopupId] = createSignal(defaultPopupId())
  const [titleId, setTitleId] = createSignal<string | undefined>(undefined)
  const [descriptionId, setDescriptionId] = createSignal<string | undefined>(undefined)
  const [triggerElement, setTriggerElement] = createSignal<HTMLElement | undefined>(undefined)
  const [popupElement, setPopupElement] = createSignal<HTMLElement | undefined>(undefined)
  const [nestedOpenDialogCount, setNestedOpenDialogCount] = createSignal(0)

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

  createEffect(open, (isOpen) => {
    if (!isOpen || !parentDialog) {
      return
    }
    return parentDialog.registerNestedOpen()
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

  function setOpen(nextOpen: boolean, eventDetails: DialogRootChangeEventDetails) {
    setOpenState(nextOpen, eventDetails)
  }

  if (props.actionsRef) {
    untrack(() =>
      props.actionsRef?.({
        close() {
          setOpen(false, createChangeEventDetails(REASONS.imperativeAction))
        },
      }),
    )
  }

  const contextValue: DialogContextValue = {
    open,
    mounted: transition.mounted,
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
    popupElement,
    setPopupElement,
    setOpen,
    registerNestedOpen,
    layerEntry,
  }

  return <DialogProvider value={contextValue}>{props.children}</DialogProvider>
}

export namespace DialogRoot {
  export type State = DialogRootState
  export type Props = DialogRootProps
  export type Actions = DialogRootActions
  export type ChangeEventReason = DialogRootChangeEventReason
  export type ChangeEventDetails = DialogRootChangeEventDetails
}
