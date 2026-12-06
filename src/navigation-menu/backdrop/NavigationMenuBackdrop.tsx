import type { JSX } from '@solidjs/web'

import { FloatingBackdrop } from '../../internals/overlay/positioner'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

export interface NavigationMenuBackdropState extends Record<string, unknown> {
  /**
   * If `true`, the popup is open.
   */
  open: boolean
  /**
   * The transition status of the popup.
   */
  transitionStatus: TransitionStatus
}

export interface NavigationMenuBackdropProps extends BaseUIComponentProps<
  'div',
  NavigationMenuBackdropState
> {}

/**
 * A backdrop for the navigation menu popup.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuBackdrop(props: NavigationMenuBackdropProps): JSX.Element {
  const root = useNavigationMenuRootContext()

  const state: NavigationMenuBackdropState = {
    get open() {
      return root.open()
    },
    get transitionStatus() {
      return root.transitionStatus()
    },
  }

  return (
    <FloatingBackdrop
      mounted={root.mounted}
      transition={root.transition}
      state={state}
      backdropProps={props}
    />
  )
}

export namespace NavigationMenuBackdrop {
  export type State = NavigationMenuBackdropState
  export type Props = NavigationMenuBackdropProps
}
