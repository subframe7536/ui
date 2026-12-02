import type { JSX } from '@solidjs/web'
import { Show, omit, untrack } from 'solid-js'

import type { BaseUIComponentProps } from '../../internals/types'

import { useSelectItemContext } from '../root/SelectRootContext'

export interface SelectItemIndicatorState extends Record<string, unknown> {
  selected: boolean
}

export interface SelectItemIndicatorProps
  extends BaseUIComponentProps<'span', SelectItemIndicatorState> {
  keepMounted?: boolean | undefined
}

export function SelectItemIndicator(props: SelectItemIndicatorProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const shouldRender = () => Boolean(props.keepMounted) || itemCtx.selected()

  const state = (): SelectItemIndicatorState => ({
    selected: itemCtx.selected(),
  })

  const rest = omit(props, 'render', 'keepMounted', 'class', 'style', 'children')

  const Render = (p: JSX.HTMLAttributes<HTMLSpanElement>) =>
    props.render ? untrack(() => props.render!(p as Record<string, unknown>, state())) : <span {...p} />

  return (
    <Show when={shouldRender()}>
      <Render
        aria-hidden="true"
        data-selected={itemCtx.selected() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {props.children ?? '✓'}
      </Render>
    </Show>
  )
}

export namespace SelectItemIndicator {
  export type Props = SelectItemIndicatorProps
  export type State = SelectItemIndicatorState
}
