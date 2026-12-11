import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NavigationMenuPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [NavigationMenuPortalProvider, useNavigationMenuPortalContext] =
  createContextProvider<NavigationMenuPortalContextValue>('NavigationMenuPortal')

export { NavigationMenuPortalProvider, useNavigationMenuPortalContext }
