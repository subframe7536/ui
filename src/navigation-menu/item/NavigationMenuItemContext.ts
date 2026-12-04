import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NavigationMenuItemContextValue {
  value: Accessor<any>
}

const [NavigationMenuItemProvider, , useOptionalNavigationMenuItemContext] =
  createContextProvider<NavigationMenuItemContextValue>('NavigationMenuItem')

export function useNavigationMenuItemContext(): NavigationMenuItemContextValue {
  const value = useOptionalNavigationMenuItemContext()
  if (!value) {
    throw new Error(
      'Base UI: NavigationMenuItem parts must be used within a <NavigationMenu.Item>.',
    )
  }
  return value
}

export { NavigationMenuItemProvider, useOptionalNavigationMenuItemContext }
