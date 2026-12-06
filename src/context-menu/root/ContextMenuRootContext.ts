import type { ReferenceElement } from '@floating-ui/dom'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ContextMenuRootContextValue {
  anchor: Accessor<ReferenceElement>
  setAnchor: (anchor: ReferenceElement) => void
  backdropRef: { current: HTMLElement | undefined }
  rootId: Accessor<string>
}

const [ContextMenuRootProvider, useContextMenuRootContext, useOptionalContextMenuRootContext] =
  createContextProvider<ContextMenuRootContextValue>(
    'Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.',
  )

export { ContextMenuRootProvider, useContextMenuRootContext, useOptionalContextMenuRootContext }
