import { createContextProvider } from '../../internals/create-context-provider'
import type { TreeItemInstance } from '../utils/state'

export interface TreeItemContextValue<T = unknown> {
  readonly item: TreeItemInstance<T>
  markGroupRendered: () => void
}

export const [TreeItemProvider, useTreeItemContext] =
  createContextProvider<TreeItemContextValue<any>>('Tree.Item')
