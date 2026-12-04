import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface NavigationMenuPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
  setArrowElement: (element: HTMLElement | undefined) => void
}

const [NavigationMenuPositionerProvider, , useOptionalNavigationMenuPositionerContext] =
  createContextProvider<NavigationMenuPositionerContextValue>('NavigationMenuPositioner')

export function useNavigationMenuPositionerContext(
  optional: true,
): NavigationMenuPositionerContextValue | undefined
export function useNavigationMenuPositionerContext(
  optional?: false,
): NavigationMenuPositionerContextValue
export function useNavigationMenuPositionerContext(
  optional = false,
): NavigationMenuPositionerContextValue | undefined {
  const context = useOptionalNavigationMenuPositionerContext()
  if (!context && !optional) {
    throw new Error(
      'Base UI: NavigationMenuPositionerContext is missing. NavigationMenuPositioner parts must be placed within <NavigationMenu.Positioner>.',
    )
  }
  return context
}

export { NavigationMenuPositionerProvider, useOptionalNavigationMenuPositionerContext }
