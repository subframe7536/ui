import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface DrawerVisualState {
  swipeProgress: number
  frontmostHeight: number
}

export interface DrawerVisualStateStore {
  getSnapshot: () => DrawerVisualState
  subscribe: (listener: () => void) => () => void
  set: (state: Partial<DrawerVisualState>) => void
}

export interface DrawerProviderContextValue {
  setDrawerOpen: (drawer: object, open: boolean) => void
  removeDrawer: (drawer: object) => void
  active: Accessor<boolean>
  visualStateStore: DrawerVisualStateStore
}

const [DrawerProviderContextProvider, useRawDrawerProviderContext] =
  createContextProvider<DrawerProviderContextValue>('DrawerProvider')

export { DrawerProviderContextProvider }

export function useDrawerProviderContext(): DrawerProviderContextValue | undefined {
  return useRawDrawerProviderContext(true)
}
