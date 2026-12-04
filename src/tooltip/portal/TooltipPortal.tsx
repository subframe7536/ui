import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useTooltipRootContext } from '../root/TooltipRootContext'

import { TooltipPortalProvider } from './TooltipPortalContext'

export interface TooltipPortalState {}

export interface TooltipPortalProps {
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
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipPortal(props: TooltipPortalProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()

  return (
    <Show when={shouldRender()}>
      <TooltipPortalProvider value={keepMounted}>
        <Portal mount={props.container ?? undefined}>{props.children}</Portal>
      </TooltipPortalProvider>
    </Show>
  )
}

export namespace TooltipPortal {
  export type State = TooltipPortalState
  export type Props = TooltipPortalProps
}
