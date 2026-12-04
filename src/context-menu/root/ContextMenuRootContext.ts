import type { ReferenceElement } from '@floating-ui/dom'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { MenuRootChangeEventDetails } from '../../menu/root/MenuRootContext'

export interface ContextMenuRootContextValue {
  anchor: Accessor<ReferenceElement>
  setAnchor: (anchor: ReferenceElement) => void
  actionsRef: {
    current:
      | { setOpen: (open: boolean, eventDetails: MenuRootChangeEventDetails) => void }
      | undefined
  }
  backdropRef: { current: HTMLElement | undefined }
  positionerRef: { current: HTMLElement | undefined }
  allowMouseUpTrigger: { current: boolean }
  initialCursorPoint: { current: { x: number; y: number } | null }
  rootId: Accessor<string>
}

const [ContextMenuRootProvider, useContextMenuRootContext, useOptionalContextMenuRootContext] =
  createContextProvider<ContextMenuRootContextValue>(
    'Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.',
  )

export { ContextMenuRootProvider, useContextMenuRootContext, useOptionalContextMenuRootContext }
