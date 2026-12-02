import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useDialogContext } from './dialog-context'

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
