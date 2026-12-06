import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

  return (
    <Render
      defaultTag="h2"
      render={props.render}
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
