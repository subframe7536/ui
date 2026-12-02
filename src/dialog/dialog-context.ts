import type { Accessor } from 'solid-js'

import { createContextProvider } from '../shared/create-context-provider'
import type { BaseUIChangeEventDetails } from '../shared/event-details'
import type { OverlayStackEntry } from '../shared/overlay/overlay-stack'
import type { REASONS } from '../shared/reasons'
import type { TransitionStatus } from '../shared/state-attributes'
import type { TransitionStatusController } from '../shared/transition-status'

export type DialogRootChangeEventReason =
  | typeof REASONS.triggerPress
  | typeof REASONS.outsidePress
  | typeof REASONS.escapeKey
  | typeof REASONS.closePress
  | typeof REASONS.focusOut
  | typeof REASONS.imperativeAction
  | typeof REASONS.none

export type DialogRootChangeEventDetails = BaseUIChangeEventDetails<DialogRootChangeEventReason>

export interface DialogRootActions {
  close: () => void
}

export interface DialogContextValue {
  open: Accessor<boolean>
  mounted: Accessor<boolean>
  transitionStatus: Accessor<TransitionStatus>
  transition: TransitionStatusController
  modal: Accessor<boolean | 'trap-focus'>
  disablePointerDismissal: Accessor<boolean>
  role: Accessor<'dialog' | 'alertdialog'>
  nested: Accessor<boolean>
  nestedOpenDialogCount: Accessor<number>
  popupId: Accessor<string>
  setPopupId: (id: string) => void
  titleId: Accessor<string | undefined>
  setTitleId: (id: string | undefined) => void
  descriptionId: Accessor<string | undefined>
  setDescriptionId: (id: string | undefined) => void
  triggerElement: Accessor<HTMLElement | undefined>
  setTriggerElement: (el: HTMLElement | undefined) => void
  popupElement: Accessor<HTMLElement | undefined>
  setPopupElement: (el: HTMLElement | undefined) => void
  setOpen: (nextOpen: boolean, eventDetails: DialogRootChangeEventDetails) => void
  registerNestedOpen: () => () => void
  layerEntry: OverlayStackEntry
}

export const [DialogProvider, useDialogContext, useOptionalDialogContext] =
  createContextProvider<DialogContextValue>('Dialog')
