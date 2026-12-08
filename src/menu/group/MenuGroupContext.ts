import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuGroupContextValue {
  groupId: Accessor<string>
  labelId: Accessor<string | undefined>
  setLabelId: (id: string | undefined) => void
}

const [MenuGroupProvider, useMenuGroupContext] =
  createContextProvider<MenuGroupContextValue>('MenuGroup')

export { MenuGroupProvider, useMenuGroupContext }

export const useOptionalMenuGroupContext = () => useMenuGroupContext(true)
