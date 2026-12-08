import { useTreeItemContext } from './item/TreeItemContext'
import type { TreeItemInstance } from './utils/state'

/**
 * Returns the `TreeItemInstance` of the nearest enclosing `Tree.Item`.
 * Throws when called outside a `Tree.Item`.
 */
export function useItem<T = unknown>(): TreeItemInstance<T> {
  return useTreeItemContext().item as TreeItemInstance<T>
}
