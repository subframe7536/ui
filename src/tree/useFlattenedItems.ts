import { useTreeRootContext } from './root/TreeRootContext'
import type { TreeItemInstance } from './utils/state'

/**
 * Returns the currently visible flattened tree items in pre-order.
 * Treat the result as read-only: intended for custom or virtualized rendering inside `Tree.Root`.
 */
export function useFlattenedItems<T = unknown>(): ReadonlyArray<TreeItemInstance<T>> {
  return useTreeRootContext().state.flattenedItems() as ReadonlyArray<TreeItemInstance<T>>
}
