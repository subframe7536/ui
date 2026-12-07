import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [MenuPortalProvider, useMenuPortalContext] = createContextProvider<MenuPortalContextValue>(
  'MenuPortal',
  {
    missingMessage:
      'Base UI: MenuPortalContext is missing. Menu portal parts must be placed within <Menu.Portal>.',
  },
)

export { MenuPortalProvider, useMenuPortalContext }

export const useOptionalMenuPortalContext = () => useMenuPortalContext(true)
