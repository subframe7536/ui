import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuCheckboxItemContextValue {
  checked: Accessor<boolean>
  disabled: Accessor<boolean>
  highlighted: Accessor<boolean>
}

const [MenuCheckboxItemProvider, useMenuCheckboxItemContext] =
  createContextProvider<MenuCheckboxItemContextValue>(
    'Base UI: MenuCheckboxItemContext is missing. <Menu.CheckboxItemIndicator> must be placed within <Menu.CheckboxItem>.',
  )

export { MenuCheckboxItemProvider, useMenuCheckboxItemContext }
