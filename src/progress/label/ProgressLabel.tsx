import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

import type { ProgressRootState } from '../root/ProgressRoot'
import { useProgressRootContext } from '../root/ProgressRootContext'

export interface ProgressLabelState extends ProgressRootState {}

export interface ProgressLabelProps extends BaseUIComponentProps<'span', ProgressLabelState> {}

/**
 * An accessible label for the progress bar.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressLabel(props: ProgressLabelProps): JSX.Element {
  const ctx = useProgressRootContext()
  const id = createId(() => props.id, 'progress-label')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setLabelId(domId)
      }
      return () => {
        if (domId && untrack(ctx.labelId) === domId) {
          ctx.setLabelId(undefined)
        }
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ProgressLabelState) => JSX.Element)(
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
      role="presentation"
      data-complete={ctx.status() === 'complete' ? '' : undefined}
      data-indeterminate={ctx.status() === 'indeterminate' ? '' : undefined}
      data-progressing={ctx.status() === 'progressing' ? '' : undefined}
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(ctx.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(ctx.state()) : props.style}
    />
  )
}

export namespace ProgressLabel {
  export type State = ProgressLabelState
  export type Props = ProgressLabelProps
}
