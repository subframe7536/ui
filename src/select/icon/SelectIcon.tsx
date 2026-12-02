import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectIconState extends Record<string, unknown> {
  open: boolean
}

export interface SelectIconProps extends BaseUIComponentProps<'span', SelectIconState> {}

export function SelectIcon(props: SelectIconProps): JSX.Element {
  const ctx = useSelectContext()

  const state = (): SelectIconState => ({
    open: ctx.open(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'children')

  const Render = (p: JSX.HTMLAttributes<HTMLSpanElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, state())) : <span {...p} />

  return (
    <Render
      aria-hidden="true"
      data-popup-open={ctx.open() ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      {props.children ?? '▼'}
    </Render>
  )
}

export namespace SelectIcon {
  export type Props = SelectIconProps
  export type State = SelectIconState
}
