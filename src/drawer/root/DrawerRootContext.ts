import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { SwipeDirection } from '../utils/swipe-dismiss'

import type { DrawerRootSnapPointChangeEventDetails } from './DrawerRoot'
import type { DrawerSnapPointsController } from './useDrawerSnapPoints'

export interface DrawerNestedChannel {
  hasNestedDrawer: Accessor<boolean>
  openCount: Accessor<number>
  swiping: Accessor<boolean>
  swipeProgress: Accessor<number>
  registerOpen: () => () => void
  reportPresence: (present: boolean) => void
  reportFrontmostHeight: (height: number) => void
  reportSwiping: (swiping: boolean) => void
  reportSwipeProgress: (progress: number) => void
  parent?: DrawerNestedChannel | undefined
}

export type DrawerSwipeDirection = SwipeDirection
export type DrawerSnapPoint = number | string

export interface DrawerViewportSwipeContextValue {
  swiping: Accessor<boolean>
  getDragStyles: () => JSX.CSSProperties
  swipeStrength: Accessor<number | null>
}

export interface DrawerRootContextValue {
  swipeDirection: Accessor<DrawerSwipeDirection>
  /**
   * Whether `Drawer.SwipeArea` is currently driving an open gesture (writing the popup's
   * swipe-movement vars imperatively). The viewport reads this to skip resetting them on open.
   */
  swipeAreaActiveRef: { current: boolean }
  /**
   * Controls whether outside-press dismissal is enabled (temporarily disabled while
   * `Drawer.SwipeArea` is completing a swipe-open gesture).
   */
  outsidePressEnabledRef: { current: boolean }
  /**
   * Whether to disable velocity-based snap skipping.
   */
  snapToSequentialPoints: Accessor<boolean>
  /**
   * Snap points used to size/position the drawer.
   */
  snapPoints: Accessor<Array<DrawerSnapPoint> | undefined>
  /**
   * The currently active snap point.
   */
  activeSnapPoint: Accessor<DrawerSnapPoint | null>
  /**
   * Updates the currently active snap point.
   */
  setActiveSnapPoint: (
    snapPoint: DrawerSnapPoint | null,
    eventDetails?: DrawerRootSnapPointChangeEventDetails,
  ) => void
  /**
   * The measured height of the frontmost open drawer within the current nested drawer stack.
   */
  frontmostHeight: Accessor<number>
  /**
   * The measured height of the drawer popup element.
   */
  popupHeight: Accessor<number>
  /**
   * Whether this drawer is nested inside a parent drawer.
   */
  nested: Accessor<boolean>
  /**
   * Called by the drawer popup to report its own measured height.
   */
  onPopupHeightChange: (height: number) => void
  /**
   * Shared parent/child communication channel for nested drawers.
   */
  nestedChannel: DrawerNestedChannel
  /**
   * DOM element of `<Drawer.Viewport>`, used for snap point measurement and touch listeners.
   */
  viewportElement: Accessor<HTMLElement | undefined>
  setViewportElement: (el: HTMLElement | undefined) => void
  viewportSwipe: Accessor<DrawerViewportSwipeContextValue | undefined>
  setViewportSwipe: (swipe: DrawerViewportSwipeContextValue | undefined) => void
  snapPointsController: DrawerSnapPointsController
}

const [DrawerRootProvider, _useDrawerRootContext, useOptionalDrawerRootContext] =
  createContextProvider<DrawerRootContextValue>('DrawerRoot')

export { DrawerRootProvider, useOptionalDrawerRootContext }

export function useDrawerRootContext(optional?: false): DrawerRootContextValue
export function useDrawerRootContext(optional: true): DrawerRootContextValue | undefined
export function useDrawerRootContext(optional?: boolean): DrawerRootContextValue | undefined {
  const ctx = useOptionalDrawerRootContext()
  if (optional !== true && ctx === undefined) {
    throw new Error(
      'Base UI: DrawerRootContext is missing. Drawer parts must be placed within <Drawer.Root>.',
    )
  }
  return ctx
}
