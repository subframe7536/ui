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
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean, eventDetails: DialogRootChangeEventDetails) => void) | undefined
  onOpenChangeComplete?: ((open: boolean) => void) | undefined
  modal?: boolean | 'trap-focus' | undefined
  disablePointerDismissal?: boolean | undefined
  role?: 'dialog' | 'alertdialog' | undefined
  actionsRef?: ((actions: DialogRootActions) => void) | undefined
  children?: JSX.Element
}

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
