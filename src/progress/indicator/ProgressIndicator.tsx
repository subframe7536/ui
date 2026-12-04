import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ProgressIndicatorState) => JSX.Element)(
          p as Record<string, unknown>,
          ctx.state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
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
