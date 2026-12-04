import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NavigationMenuPortalContextValue {
  keepMounted: Accessor<boolean>
}

const [NavigationMenuPortalProvider, , useOptionalNavigationMenuPortalContext] =
  createContextProvider<NavigationMenuPortalContextValue>('NavigationMenuPortal')

export function useNavigationMenuPortalContext(): NavigationMenuPortalContextValue {
  const value = useOptionalNavigationMenuPortalContext()
  if (value === undefined) {
    throw new Error('Base UI: <NavigationMenu.Portal> is missing.')
  }
  return value
}

export { NavigationMenuPortalProvider, useOptionalNavigationMenuPortalContext }
