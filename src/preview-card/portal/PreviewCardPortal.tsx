import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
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
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'ref')

  return (
    <Show when={shouldRender()}>
      <PreviewCardPortalProvider value={keepMounted}>
        <Portal mount={props.container ?? undefined}>
          <Render defaultTag="div" {...rest} ref={props.ref} />
        </Portal>
      </PreviewCardPortalProvider>
    </Show>
  )
}

export namespace PreviewCardPortal {
  export type State = PreviewCardPortalState
  export type Props = PreviewCardPortalProps
}
