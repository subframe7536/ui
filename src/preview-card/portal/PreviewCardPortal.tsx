import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'

import { PreviewCardPortalProvider } from './PreviewCardPortalContext'

export interface PreviewCardPortalState {}

export interface PreviewCardPortalProps {
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
  children?: JSX.Element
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

  return (
    <Show when={shouldRender()}>
      <PreviewCardPortalProvider value={keepMounted}>
        <Portal mount={props.container ?? undefined}>{props.children}</Portal>
      </PreviewCardPortalProvider>
    </Show>
  )
}

export namespace PreviewCardPortal {
  export type State = PreviewCardPortalState
  export type Props = PreviewCardPortalProps
}
