import { createContextProvider } from '../../internals/create-context-provider'
import type { TreeState } from '../utils/state'

export interface TreeRootContextValue<T = unknown> {
  state: TreeState<T>
  keepMounted: () => boolean
  hiddenUntilFound: () => boolean
  virtualized: () => boolean
}

export const [TreeRootProvider, useTreeRootContext] =
  createContextProvider<TreeRootContextValue<any>>('Tree.Root')
