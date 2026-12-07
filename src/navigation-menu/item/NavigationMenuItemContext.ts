import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NavigationMenuItemContextValue {
  value: Accessor<any>
}

export const [NavigationMenuItemProvider, useNavigationMenuItemContext] =
  createContextProvider<NavigationMenuItemContextValue>('NavigationMenuItem', {
    missingMessage:
      'Base UI: NavigationMenuItem parts must be used within a <NavigationMenu.Item>.',
  })
