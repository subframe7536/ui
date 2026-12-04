import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { EMPTY_STATE, createId } from '../../internals/utils'

import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverTitleState extends Record<string, unknown> {}

export interface PopoverTitleProps extends BaseUIComponentProps<'h2', PopoverTitleState> {}

/**
 * A heading that labels the popover.
 * Renders an `<h2>` element.
 */
export function PopoverTitle(props: PopoverTitleProps): JSX.Element {
  const ctx = usePopoverContext()
  const id = createId(() => props.id, 'popover-title')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setTitleId(domId)
      }
      return () => {
        if (domId && untrack(ctx.titleId) === domId) {
          ctx.setTitleId(undefined)
        }
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  const Render = (p: RenderElementProps<'h2'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PopoverTitleState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <h2 {...(p as ElementPropsOf<'h2'>)} />
  }

  return (
    <Render
      {...rest}
      id={id()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    />
  )
}

export namespace PopoverTitle {
  export type Props = PopoverTitleProps
  export type State = PopoverTitleState
}
