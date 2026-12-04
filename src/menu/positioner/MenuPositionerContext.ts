import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface MenuPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
  setArrowElement: (el: HTMLElement | undefined) => void
}

const [MenuPositionerProvider, useMenuPositionerContext, useOptionalMenuPositionerContext] =
  createContextProvider<MenuPositionerContextValue>(
    'Base UI: MenuPositionerContext is missing. Menu positioner parts must be placed within <Menu.Positioner>.',
  )

export { MenuPositionerProvider, useMenuPositionerContext, useOptionalMenuPositionerContext }
