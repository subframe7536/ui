import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogPortalState {}

export interface DialogPortalProps {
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
export function DialogPortal(props: DialogPortalProps): JSX.Element {
  const ctx = useDialogContext()
  const shouldRender = () => Boolean(props.keepMounted) || ctx.mounted()

  return (
    <Show when={shouldRender()}>
      <Portal mount={props.container ?? undefined}>{props.children}</Portal>
    </Show>
  )
}

export namespace DialogPortal {
  export type State = DialogPortalState
  export type Props = DialogPortalProps
}
