import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { MenuRootChangeEventDetails } from '../root/MenuRootContext'

export interface MenuRadioGroupContextValue {
  value: Accessor<unknown>
  setValue: (nextValue: unknown, eventDetails: MenuRootChangeEventDetails) => void
  disabled: Accessor<boolean>
}

const [MenuRadioGroupProvider, useMenuRadioGroupContext] =
  createContextProvider<MenuRadioGroupContextValue>('MenuRadioGroup', {
    missingMessage:
      'Base UI: MenuRadioGroupContext is missing. <Menu.RadioItem> must be placed within <Menu.RadioGroup>.',
  })

export { MenuRadioGroupProvider, useMenuRadioGroupContext }
