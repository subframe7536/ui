import { useResizablePanelContext } from './panel/ResizablePanelContext'
import type { ResizablePanelContextValue } from './panel/ResizablePanelContext'

export type { ResizablePanelContextValue }

/**
 * Returns the imperative panel API for the nearest enclosing `Resizable.Panel`.
 * Throws when called outside a `Resizable.Panel`.
 */
export function usePanel(): ResizablePanelContextValue {
  return useResizablePanelContext()
}
