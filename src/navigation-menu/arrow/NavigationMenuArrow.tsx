import type { JSX } from '@solidjs/web'

import { FloatingArrow } from '../../internals/overlay/positioner'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useNavigationMenuPositionerContext } from '../positioner/NavigationMenuPositionerContext'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

export interface NavigationMenuArrowState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface NavigationMenuArrowProps extends BaseUIComponentProps<
  'div',
  NavigationMenuArrowState
> {}

/**
 * Displays an element pointing toward the navigation menu's current anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuArrow(props: NavigationMenuArrowProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  const positioning = useNavigationMenuPositionerContext()

  const state: NavigationMenuArrowState = {
    get open() {
      return root.open()
    },
    get side() {
      return positioning.side()
    },
    get align() {
      return positioning.align()
    },
    get uncentered() {
      return positioning.arrowUncentered()
    },
  }

  return (
    <FloatingArrow
      positioner={positioning}
      open={root.open}
      disableStartingTransition={root.transitionStatus() === 'starting'}
      state={state}
      arrowProps={props}
    />
  )
}

export namespace NavigationMenuArrow {
  export type State = NavigationMenuArrowState
  export type Props = NavigationMenuArrowProps
}
