import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
import type { ProgressRootState } from '../root/ProgressRoot'
import { useProgressRootContext } from '../root/ProgressRootContext'

export interface ProgressIndicatorState extends ProgressRootState {}

export interface ProgressIndicatorProps extends BaseUIComponentProps<
  'div',
  ProgressIndicatorState
> {}

/**
 * Visualizes the completion status of the task.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressIndicator(props: ProgressIndicatorProps): JSX.Element {
  const ctx = useProgressRootContext()
  const rest = omit(props, 'render', 'class', 'style')

  const mergedStyle = (): JSX.CSSProperties | string | undefined => {
    const pct = ctx.percentageValue()
    const baseStyle: JSX.CSSProperties =
      pct === undefined || pct === null
        ? {}
        : {
            'inset-inline-start': 0,
            height: 'inherit',
            width: `${pct}%`,
          }

    const userStyle = typeof props.style === 'function' ? props.style(ctx.state()) : props.style
    if (typeof userStyle === 'string') {
      if (pct === undefined || pct === null) {
        return userStyle
      }
      return `inset-inline-start: 0; height: inherit; width: ${pct}%; ${userStyle}`
    }
    return userStyle ? { ...baseStyle, ...userStyle } : baseStyle
  }

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={createGetterState(ctx.state, ['status'])}
      data-complete={ctx.status() === 'complete' ? '' : undefined}
      data-indeterminate={ctx.status() === 'indeterminate' ? '' : undefined}
      data-progressing={ctx.status() === 'progressing' ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(ctx.state()) : props.class}
      style={mergedStyle()}
    />
  )
}

export namespace ProgressIndicator {
  export type State = ProgressIndicatorState
  export type Props = ProgressIndicatorProps
}
