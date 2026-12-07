import type { ReferenceElement } from '@floating-ui/dom'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface ContextMenuRootContextValue {
  anchor: Accessor<ReferenceElement>
  setAnchor: (anchor: ReferenceElement) => void
  backdropRef: { current: HTMLElement | undefined }
  rootId: Accessor<string>
}

const [ContextMenuRootProvider, useContextMenuRootContext] =
  createContextProvider<ContextMenuRootContextValue>('ContextMenuRoot', {
    missingMessage:
      'Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.',
  })

export function createVirtualAnchor(x: number, y: number, size = 0): ReferenceElement {
  return {
    getBoundingClientRect() {
      return {
        x,
        y,
        top: y,
        left: x,
        right: x + size,
        bottom: y + size,
        width: size,
        height: size,
        toJSON() {
          return this
        },
      } as DOMRect
    },
  }
}

export { ContextMenuRootProvider, useContextMenuRootContext }

export const useOptionalContextMenuRootContext = () => useContextMenuRootContext(true)
