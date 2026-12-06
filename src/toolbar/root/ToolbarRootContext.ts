import { createEffect } from 'solid-js'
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
}

const [ToolbarRootContextProvider, , useOptionalToolbarRootContext] =
  createContextProvider<ToolbarRootContextValue>('ToolbarRoot')

export { ToolbarRootContextProvider }

export function useToolbarCompositeItem(
  element: Accessor<HTMLElement | null>,
  itemDisabled: Accessor<boolean>,
  tabIndexProp: Accessor<number | string | boolean | undefined>,
): { compositeItem: ToolbarCompositeItem; tabIndex: () => number | string } {
  const rootContext = useToolbarRootContext()

  const compositeItem: ToolbarCompositeItem = {
    element: () => element() ?? undefined,
    disabled: itemDisabled,
  }

  createEffect(element, (el) => {
    if (!el) {
      return
    }
    return rootContext.registerItem(compositeItem)
  })

  const tabIndex = (): number | string => {
    const prop = tabIndexProp()
    return typeof prop === 'number' || typeof prop === 'string'
      ? prop
      : rootContext.getItemTabIndex(compositeItem)
  }

  return { compositeItem, tabIndex }
}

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
