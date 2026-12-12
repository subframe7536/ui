import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { OwnedPortal } from '../../internals/overlay/portal'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

export interface ToastPortalState extends Record<string, unknown> {}

export interface ToastPortalProps extends BaseUIComponentProps<'div', ToastPortalState> {
  /**
   * A parent element to render the portal element into.
   */
  container?: HTMLElement | ShadowRoot | null | undefined
}

/**
 * A portal element that moves the viewport to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastPortal(props: ToastPortalProps): JSX.Element {
  const rest = omit(props, 'container', 'ref')

  return (
    <OwnedPortal container={props.container}>
      <Render defaultTag="div" {...rest} ref={props.ref} />
    </OwnedPortal>
  )
}

export namespace ToastPortal {
  export type State = ToastPortalState
  export type Props = ToastPortalProps
}
