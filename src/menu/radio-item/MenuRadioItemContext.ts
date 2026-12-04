import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuRadioItemContextValue {
  checked: Accessor<boolean>
  disabled: Accessor<boolean>
  highlighted: Accessor<boolean>
}

const [MenuRadioItemProvider, useMenuRadioItemContext] =
  createContextProvider<MenuRadioItemContextValue>(
    'Base UI: MenuRadioItemContext is missing. <Menu.RadioItemIndicator> must be placed within <Menu.RadioItem>.',
  )

export { MenuRadioItemProvider, useMenuRadioItemContext }
