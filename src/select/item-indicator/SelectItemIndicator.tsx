import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { useSelectItemContext } from '../root/SelectRootContext'

export interface SelectItemIndicatorState extends Record<string, unknown> {
  selected: boolean
  transitionStatus: TransitionStatus
}

export interface SelectItemIndicatorProps extends BaseUIComponentProps<
  'span',
  SelectItemIndicatorState
> {
  /**
   * Whether to keep the HTML element in the DOM when the item is not selected.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the select item is selected.
 * Renders a `<span>` element.
 */
export function SelectItemIndicator(props: SelectItemIndicatorProps): JSX.Element {
  const itemCtx = useSelectItemContext()
  const shouldRender = () => Boolean(props.keepMounted) || itemCtx.selected()

  const state: SelectItemIndicatorState = {
    get selected() {
      return itemCtx.selected()
    },
    get transitionStatus() {
      return 'idle'
    },
  }

  const rest = omit(props, 'render', 'keepMounted', 'class', 'style', 'children')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="span"
        render={props.render}
        state={state}
        aria-hidden="true"
        data-selected={itemCtx.selected() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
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
