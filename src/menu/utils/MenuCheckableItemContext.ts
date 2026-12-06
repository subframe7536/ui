import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export type MenuCheckableItemKind = 'checkbox' | 'radio'

export interface MenuCheckableItemContextValue {
  kind: MenuCheckableItemKind
  checked: Accessor<boolean>
  disabled: Accessor<boolean>
  highlighted: Accessor<boolean>
}

const [MenuCheckableItemProvider, , useOptionalMenuCheckableItemContext] =
  createContextProvider<MenuCheckableItemContextValue>('MenuCheckableItem')

export { MenuCheckableItemProvider }

export function useMenuCheckableItemContext(
  expectedKind: MenuCheckableItemKind,
): MenuCheckableItemContextValue {
  const ctx = useOptionalMenuCheckableItemContext()
  if (!ctx || ctx.kind !== expectedKind) {
    throw new Error(
      expectedKind === 'checkbox'
        ? 'Base UI: MenuCheckboxItemContext is missing. <Menu.CheckboxItemIndicator> must be placed within <Menu.CheckboxItem>.'
        : 'Base UI: MenuRadioItemContext is missing. <Menu.RadioItemIndicator> must be placed within <Menu.RadioItem>.',
    )
  }
  return ctx
}
