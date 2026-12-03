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

export interface ProgressTrackState extends ProgressRootState {}

export interface ProgressTrackProps extends BaseUIComponentProps<'div', ProgressTrackState> {}

/**
 * Contains the progress bar indicator.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Progress](https://base-ui.com/react/components/progress)
 */
export function ProgressTrack(props: ProgressTrackProps): JSX.Element {
  const ctx = useProgressRootContext()
  const rest = omit(props, 'render', 'class', 'style')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ProgressTrackState) => JSX.Element)(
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
      style={typeof props.style === 'function' ? props.style(ctx.state()) : props.style}
    />
  )
}

export namespace ProgressTrack {
  export type State = ProgressTrackState
  export type Props = ProgressTrackProps
}
