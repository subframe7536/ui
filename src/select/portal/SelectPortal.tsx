import { Portal } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectPortalState {}

export interface SelectPortalProps {
  container?: Node | null | undefined
  keepMounted?: boolean | undefined
  children?: JSX.Element
}

export function SelectPortal(props: SelectPortalProps): JSX.Element {
  const ctx = useSelectContext()
  const shouldRender = () => Boolean(props.keepMounted) || ctx.mounted()

  return (
    <Show when={shouldRender()}>
      <Portal mount={props.container ?? undefined}>{props.children}</Portal>
    </Show>
  )
}

export namespace SelectPortal {
  export type Props = SelectPortalProps
  export type State = SelectPortalState
}
