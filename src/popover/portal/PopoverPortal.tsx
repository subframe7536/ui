import type { JSX } from '@solidjs/web'

import { FloatingPortal } from '../../internals/overlay/positioner'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePopoverContext } from '../root/PopoverRootContext'

import { PopoverPortalProvider } from './PopoverPortalContext'

export interface PopoverPortalState extends Record<string, unknown> {}

export interface PopoverPortalProps extends BaseUIComponentProps<'div', PopoverPortalState> {
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 */
export function PopoverPortal(props: PopoverPortalProps): JSX.Element {
  const ctx = usePopoverContext()
  return (
    <FloatingPortal
      provider={PopoverPortalProvider}
      mounted={ctx.mounted}
      ownerNode={ctx.triggerElement}
      portalProps={props}
    />
  )
}

export namespace PopoverPortal {
  export type State = PopoverPortalState
  export type Props = PopoverPortalProps
}
