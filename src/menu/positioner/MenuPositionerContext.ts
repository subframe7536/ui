import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface MenuPositionerContextValue {
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
  setArrowElement: (el: HTMLElement | undefined) => void
}

const [MenuPositionerProvider, useMenuPositionerContext] =
  createContextProvider<MenuPositionerContextValue>('MenuPositioner')

export { MenuPositionerProvider, useMenuPositionerContext }
