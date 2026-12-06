import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
import type { ProgressRootState } from '../root/ProgressRoot'
import { useProgressRootContext } from '../root/ProgressRootContext'

export interface ProgressValueState extends ProgressRootState {}

export interface ProgressValueProps extends Omit<
  BaseUIComponentProps<'span', ProgressValueState>,
  'children'
> {
  children?:
    | null
    | ((formattedValue: string | null, value: number | null) => JSX.Element)
    | undefined
}

/**
 * A text element displaying the current value.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressValue(props: ProgressValueProps): JSX.Element {
  const ctx = useProgressRootContext()
  const rest = omit(props, 'render', 'class', 'style', 'children')

  const content = (): JSX.Element => {
    const indeterminate = ctx.status() === 'indeterminate'
    const formattedArg = indeterminate ? 'indeterminate' : ctx.formattedValue()
    const formattedDisplay = indeterminate ? null : ctx.formattedValue()

    if (typeof props.children === 'function') {
      return props.children(formattedArg, ctx.value())
    }
    return formattedDisplay
  }

  return (
    <Render
      defaultTag="span"
      render={props.render}
      state={createGetterState(ctx.state, ['status'])}
      aria-hidden="true"
      data-complete={ctx.status() === 'complete' ? '' : undefined}
      data-indeterminate={ctx.status() === 'indeterminate' ? '' : undefined}
      data-progressing={ctx.status() === 'progressing' ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(ctx.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(ctx.state()) : props.style}
    >
      {content()}
    </Render>
  )
}

export namespace ProgressValue {
  export type State = ProgressValueState
  export type Props = ProgressValueProps
}
