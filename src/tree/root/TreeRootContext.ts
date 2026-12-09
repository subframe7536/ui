import type { JSX } from '@solidjs/web'

import { createContextProvider } from '../../internals/create-context-provider'
import type { TreeItemInstance, TreeState } from '../utils/state'

export interface TreeRootContextValue<T = unknown> {
  state: TreeState<T>
  keepMounted: () => boolean
  hiddenUntilFound: () => boolean
  renderItem: (item: TreeItemInstance<T>) => JSX.Element
}

export const [TreeRootProvider, useTreeRootContext] =
  createContextProvider<TreeRootContextValue<any>>('Tree.Root')
