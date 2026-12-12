import type { JSX } from '@solidjs/web'

import { FloatingPortal } from '../../internals/overlay/positioner'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'

import { PreviewCardPortalProvider } from './PreviewCardPortalContext'

export interface PreviewCardPortalState extends Record<string, unknown> {}

export interface PreviewCardPortalProps extends BaseUIComponentProps<
  'div',
  PreviewCardPortalState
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
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardPortal(props: PreviewCardPortalProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  return (
    <FloatingPortal
      provider={PreviewCardPortalProvider}
      mounted={ctx.mounted}
      ownerNode={ctx.triggerElement}
      portalProps={props}
    />
  )
}

export namespace PreviewCardPortal {
  export type State = PreviewCardPortalState
  export type Props = PreviewCardPortalProps
}
