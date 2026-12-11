import { createContextProvider } from '../../internals/create-context-provider'
import type { OverlayPositionerContextValue } from '../../internals/overlay/positioner'

export type NavigationMenuPositionerContextValue = OverlayPositionerContextValue

const [NavigationMenuPositionerProvider, useNavigationMenuPositionerContext] =
  createContextProvider<NavigationMenuPositionerContextValue>('NavigationMenuPositioner')

export { NavigationMenuPositionerProvider, useNavigationMenuPositionerContext }
