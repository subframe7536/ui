import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NavigationMenuItemContextValue {
  value: Accessor<any>
}

export const [NavigationMenuItemProvider, useNavigationMenuItemContext] =
  createContextProvider<NavigationMenuItemContextValue>('NavigationMenuItem')
