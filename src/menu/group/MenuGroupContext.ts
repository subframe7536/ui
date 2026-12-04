import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuGroupContextValue {
  groupId: Accessor<string>
  labelId: Accessor<string | undefined>
  setLabelId: (id: string | undefined) => void
}

const [MenuGroupProvider, useMenuGroupContext, useOptionalMenuGroupContext] =
  createContextProvider<MenuGroupContextValue>(
    'Base UI: MenuGroupContext is missing. Menu group parts must be placed within <Menu.Group>.',
  )

export { MenuGroupProvider, useMenuGroupContext, useOptionalMenuGroupContext }
