import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface DrawerViewportContextValue {
  swiping: Accessor<boolean>
  getDragStyles: () => JSX.CSSProperties
  swipeStrength: Accessor<number | null>
  setSwipeDismissed: (dismissed: boolean) => void
}

export const [DrawerViewportProvider, , useDrawerViewportContext] =
  createContextProvider<DrawerViewportContextValue>('DrawerViewport')
