import type { JSX } from '@solidjs/web'
import { createSignal } from 'solid-js'

import { DrawerProviderContextProvider } from './DrawerProviderContext'
import type { DrawerVisualState, DrawerVisualStateStore } from './DrawerProviderContext'

export interface DrawerProviderState {}

export interface DrawerProviderProps {
  children?: JSX.Element
}

function createVisualStateStore(): DrawerVisualStateStore {
  let state: DrawerVisualState = {
    swipeProgress: 0,
    frontmostHeight: 0,
  }
  const listeners = new Set<() => void>()

  return {
    getSnapshot: () => state,
    set(nextState) {
      let nextSwipeProgress = state.swipeProgress
      if (nextState.swipeProgress !== undefined) {
        nextSwipeProgress = Number.isFinite(nextState.swipeProgress) ? nextState.swipeProgress : 0
      }

      let nextFrontmostHeight = state.frontmostHeight
      if (nextState.frontmostHeight !== undefined) {
        nextFrontmostHeight = Number.isFinite(nextState.frontmostHeight)
          ? nextState.frontmostHeight
          : 0
      }

      if (
        nextSwipeProgress === state.swipeProgress &&
        nextFrontmostHeight === state.frontmostHeight
      ) {
        return
      }

      state = {
        swipeProgress: nextSwipeProgress,
        frontmostHeight: nextFrontmostHeight,
      }

      listeners.forEach((listener) => {
        listener()
      })
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

/**
 * Provides a shared context for coordinating global Drawer UI, such as indent/background effects based on whether any Drawer is open.
 * Doesn't render its own HTML element.
 *
 * Documentation: [Base UI Drawer](https://base-ui.com/react/components/drawer)
 */
export function DrawerProvider(props: DrawerProviderProps): JSX.Element {
  const openDrawers = new Set<object>()
  const [active, setActive] = createSignal(false)
  const visualStateStore = createVisualStateStore()

  function setDrawerOpen(drawer: object, open: boolean) {
    if (openDrawers.has(drawer) === open) {
      return
    }

    const wasActive = openDrawers.size > 0
    if (open) {
      openDrawers.add(drawer)
    } else {
      openDrawers.delete(drawer)
    }
    const isActive = openDrawers.size > 0
    if (isActive !== wasActive) {
      setActive(isActive)
    }
  }

  function removeDrawer(drawer: object) {
    setDrawerOpen(drawer, false)
  }

  return (
    <DrawerProviderContextProvider
      value={{
        setDrawerOpen,
        removeDrawer,
        active,
        visualStateStore,
      }}
    >
      {props.children}
    </DrawerProviderContextProvider>
  )
}

export namespace DrawerProvider {
  export type State = DrawerProviderState
  export type Props = DrawerProviderProps
}
