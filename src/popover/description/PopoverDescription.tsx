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

export interface PopoverDescriptionState extends Record<string, unknown> {}

export interface PopoverDescriptionProps extends BaseUIComponentProps<
  'p',
  PopoverDescriptionState
> {}

/**
 * A paragraph with additional information about the popover.
 * Renders a `<p>` element.
 */
export function PopoverDescription(props: PopoverDescriptionProps): JSX.Element {
  const ctx = usePopoverContext()
  const id = createId(() => props.id, 'popover-description')
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ node: el(), propId: id(), render: props.render }),
    ({ node }) => {
      const domId = node?.getAttribute('id') || undefined
      if (domId) {
        ctx.setDescriptionId(domId)
      }
      return () => {
        if (domId && untrack(ctx.descriptionId) === domId) {
          ctx.setDescriptionId(undefined)
        }
      }
    },
  )

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  const Render = (p: RenderElementProps<'p'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PopoverDescriptionState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <p {...(p as ElementPropsOf<'p'>)} />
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

export namespace PopoverDescription {
  export type Props = PopoverDescriptionProps
  export type State = PopoverDescriptionState
}
