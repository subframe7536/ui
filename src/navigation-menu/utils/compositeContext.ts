import type { CompositeItem, CompositeNavigation } from '../../internals/composite'
import { createContextProvider } from '../../internals/create-context-provider'

export type NavigationMenuCompositeContextValue = CompositeNavigation<CompositeItem>

const [NavigationMenuCompositeProvider, useNavigationMenuCompositeContext] =
  createContextProvider<NavigationMenuCompositeContextValue>('NavigationMenuComposite')

export { NavigationMenuCompositeProvider, useNavigationMenuCompositeContext }

export const useOptionalNavigationMenuCompositeContext = () =>
  useNavigationMenuCompositeContext(true)
