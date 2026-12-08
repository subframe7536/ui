import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useDialogContext } from '../root/DialogRootContext'

import { DialogPortalProvider } from './DialogPortalContext'

export interface DialogPortalState extends Record<string, unknown> {}

export interface DialogPortalProps extends BaseUIComponentProps<'div', DialogPortalState> {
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
export function DialogPortal(props: DialogPortalProps): JSX.Element {
  const ctx = useDialogContext()
  const keepMounted = () => Boolean(props.keepMounted)
  const shouldRender = () => keepMounted() || ctx.mounted()
  const rest = omit(props, 'container', 'keepMounted', 'ref')

  return (
    <Show when={shouldRender()}>
      <DialogPortalProvider
        value={{
          get keepMounted() {
            return keepMounted()
          },
        }}
      >
        <Portal mount={props.container ?? undefined}>
          <Render defaultTag="div" {...rest} ref={props.ref} />
        </Portal>
      </DialogPortalProvider>
    </Show>
  )
}

export namespace DialogPortal {
  export type State = DialogPortalState
  export type Props = DialogPortalProps
}
