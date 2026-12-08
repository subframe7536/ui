import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

/**
 * Imperative panel API returned by `Resizable.usePanel()` inside panel content.
 */
export interface ResizablePanelContextValue {
  /**
   * Panel id, the key of this panel in layout records.
   */
  readonly id: string
  /**
   * Current size of the panel as a percentage of the group (0-100).
   */
  size: Accessor<number>
  /**
   * Whether the panel is `collapsible` and currently at its `collapsedSize`.
   */
  collapsed: Accessor<boolean>
  /**
   * Collapses the panel to `collapsedSize`.
   */
  collapse: () => void
  /**
   * Expands the panel to its last expanded size, or `min`.
   */
  expand: () => void
  /**
   * Resizes the panel to a percentage of the group (0-100).
   */
  resize: (size: number) => void
}

export const [ResizablePanelProvider, useResizablePanelContext] =
  createContextProvider<ResizablePanelContextValue>('Resizable.Panel')
