import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogPortalState {}

export interface DialogPortalProps {
  container?: Node | null | undefined
  keepMounted?: boolean | undefined
  children?: JSX.Element
}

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
