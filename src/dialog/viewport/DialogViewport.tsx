import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'

import { useDialogContext } from '../root/DialogRootContext'

export interface DialogViewportState extends Record<string, unknown> {
  open: boolean
  transitionStatus: TransitionStatus
  nested: boolean
  nestedDialogOpen: boolean
}

export interface DialogViewportProps extends BaseUIComponentProps<'div', DialogViewportState> {}

export function DialogViewport(props: DialogViewportProps): JSX.Element {
  const ctx = useDialogContext()

  const state = (): DialogViewportState => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
    nested: ctx.nested(),
    nestedDialogOpen: ctx.nestedOpenDialogCount() > 0,
  })

  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: JSX.HTMLAttributes<HTMLDivElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, state())) : <div {...p} />

  return (
    <Render
      role="presentation"
      {...ctx.transition.dataAttrs}
      data-nested={ctx.nested() ? '' : undefined}
      data-nested-dialog-open={ctx.nestedOpenDialogCount() > 0 ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace DialogViewport {
  export type Props = DialogViewportProps
  export type State = DialogViewportState
}
