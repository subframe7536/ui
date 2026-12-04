import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { usePopoverContext } from '../root/PopoverRootContext'

import { PopoverPortalProvider } from './PopoverPortalContext'

export interface PopoverPortalState {}

export interface PopoverPortalProps {
  /**
   * A parent element to render the portal element into.
   */
  container?: Element | ShadowRoot | null | undefined
  /**
   * Whether to keep the portal mounted in the DOM while the popup is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
  children?: JSX.Element
}

/**
 * A portal element that moves the popup to a different part of the DOM.
 * By default, the portal element is appended to `<body>`.
 */
export function PopoverPortal(props: PopoverPortalProps): JSX.Element {
  const ctx = usePopoverContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()

  return (
    <Show when={shouldRender()}>
      <PopoverPortalProvider value={{ keepMounted }}>
        <Portal mount={props.container ?? undefined}>{props.children}</Portal>
      </PopoverPortalProvider>
    </Show>
  )
}

export namespace PopoverPortal {
  export type State = PopoverPortalState
  export type Props = PopoverPortalProps
}
