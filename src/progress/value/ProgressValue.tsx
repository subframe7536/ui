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

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ProgressValueState) => JSX.Element)(
          p as Record<string, unknown>,
          ctx.state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Render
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
