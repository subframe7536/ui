import type { Accessor } from 'solid-js'

import type { CompositeItem } from '../../internals/composite'
import { createContextProvider } from '../../internals/create-context-provider'
import type { Orientation } from '../../internals/types'

export type ToolbarCompositeItem = CompositeItem

export interface ToolbarRootContextValue {
  disabled: Accessor<boolean>
  orientation: Accessor<Orientation>
  registerItem: (item: ToolbarCompositeItem) => () => void
  getItemTabIndex: (item: ToolbarCompositeItem) => 0 | -1
  setActiveItem: (item: ToolbarCompositeItem) => void
}

const [ToolbarRootContextProvider, , useOptionalToolbarRootContext] =
  createContextProvider<ToolbarRootContextValue>('ToolbarRoot')

export { ToolbarRootContextProvider }

export function useToolbarRootContext(optional?: false): ToolbarRootContextValue
export function useToolbarRootContext(optional: true): ToolbarRootContextValue | undefined
export function useToolbarRootContext(optional?: boolean): ToolbarRootContextValue | undefined {
  const context = useOptionalToolbarRootContext()
  if (context === undefined && !optional) {
    throw new Error(
      'Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.',
    )
  }

  return context
}
