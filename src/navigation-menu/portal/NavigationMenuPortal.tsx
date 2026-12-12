import type { JSX } from '@solidjs/web'

import { FloatingPortal } from '../../internals/overlay/positioner'
import type { BaseUIComponentProps } from '../../internals/types'
import { useNavigationMenuRootContext } from '../root/NavigationMenuRootContext'

import { NavigationMenuPortalProvider } from './NavigationMenuPortalContext'

export interface NavigationMenuPortalState extends Record<string, unknown> {}

export interface NavigationMenuPortalProps extends BaseUIComponentProps<
  'div',
  NavigationMenuPortalState
> {
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu)
 */
export function NavigationMenuPortal(props: NavigationMenuPortalProps): JSX.Element {
  const root = useNavigationMenuRootContext()
  return (
    <FloatingPortal
      provider={NavigationMenuPortalProvider}
      mounted={root.mounted}
      ownerNode={root.rootElement}
      portalProps={props}
    />
  )
}

export namespace NavigationMenuPortal {
  export type State = NavigationMenuPortalState
  export type Props = NavigationMenuPortalProps
}
