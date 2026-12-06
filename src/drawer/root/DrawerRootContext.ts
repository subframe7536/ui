import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { SwipeDirection } from '../utils/swipe-dismiss'

import type { DrawerRootSnapPointChangeEventDetails } from './DrawerRoot'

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
   * Whether the current drawer has a nested drawer mounted in its stack (including while it is
   * transitioning out).
   */
  hasNestedDrawer: Accessor<boolean>
  /**
   * The number of nested drawers currently open inside this drawer (excluding plain Dialogs/AlertDialogs).
   */
  nestedOpenDrawerCount: Accessor<number>
  /**
   * Registers an open nested drawer and returns a cleanup function.
   */
  registerNestedDrawerOpen: () => () => void
  /**
   * Whether this drawer is nested inside a parent drawer.
   */
  nested: Accessor<boolean>
  /**
   * Called by the drawer popup to report its own measured height.
   */
  onPopupHeightChange: (height: number) => void
  /**
   * Whether a nested drawer is currently being swiped.
   */
  nestedSwiping: Accessor<boolean>
  /**
   * Provides nested swipe progress as a reactive accessor.
   */
  nestedSwipeProgress: Accessor<number>
  /**
   * Called by a nested drawer to report whether it is still present (open or transitioning out).
   */
  onNestedDrawerPresenceChange: (present: boolean) => void
  /**
   * Called by a nested drawer to report the frontmost height of its own stack.
   */
  onNestedFrontmostHeightChange: (height: number) => void
  /**
   * Called by a nested drawer to report whether it's being swiped.
   */
  onNestedSwipingChange: (swiping: boolean) => void
  /**
   * Called by a nested drawer to report its swipe progress.
   */
  onNestedSwipeProgressChange: (progress: number) => void
  /**
   * Provided to nested drawers so they can report their frontmost height to the parent drawer.
   */
  notifyParentFrontmostHeight?: ((height: number) => void) | undefined
  /**
   * Provided to nested drawers so they can report swiping to the parent drawer.
   */
  notifyParentSwipingChange?: ((swiping: boolean) => void) | undefined
  /**
   * Provided to nested drawers so they can report swipe progress to the parent drawer.
   */
  notifyParentSwipeProgressChange?: ((progress: number) => void) | undefined
  /**
   * Provided to nested drawers so they can report whether they are still present (open or
   * transitioning out) to the parent drawer.
   */
  notifyParentHasNestedDrawer?: ((present: boolean) => void) | undefined
  /**
   * DOM element of `<Drawer.Backdrop>`, used to synchronize swipe progress and `data-swiping`.
   */
  backdropElement: Accessor<HTMLElement | undefined>
  setBackdropElement: (el: HTMLElement | undefined) => void
  /**
   * DOM element of `<Drawer.Viewport>`, used for snap point measurement and touch listeners.
   */
  viewportElement: Accessor<HTMLElement | undefined>
  setViewportElement: (el: HTMLElement | undefined) => void
  viewportSwipe: Accessor<DrawerViewportSwipeContextValue | undefined>
  setViewportSwipe: (swipe: DrawerViewportSwipeContextValue | undefined) => void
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
