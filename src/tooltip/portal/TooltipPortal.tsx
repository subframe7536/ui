import type { JSX } from '@solidjs/web'

import { FloatingPortal } from '../../internals/overlay/positioner'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTooltipRootContext } from '../root/TooltipRootContext'

import { TooltipPortalProvider } from './TooltipPortalContext'

export interface TooltipPortalState extends Record<string, unknown> {}

export interface TooltipPortalProps extends BaseUIComponentProps<'div', TooltipPortalState> {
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
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipPortal(props: TooltipPortalProps): JSX.Element {
  const ctx = useTooltipRootContext()
  return (
    <FloatingPortal
      provider={TooltipPortalProvider}
      mounted={ctx.mounted}
      ownerNode={ctx.triggerElement}
      portalProps={props}
    />
  )
}

export namespace TooltipPortal {
  export type State = TooltipPortalState
  export type Props = TooltipPortalProps
}
