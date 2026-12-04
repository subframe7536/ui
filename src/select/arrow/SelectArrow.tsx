import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectArrowState extends Record<string, unknown> {
  open: boolean
  side: Side
  align: Align
  uncentered: boolean
}

export interface SelectArrowProps extends BaseUIComponentProps<'div', SelectArrowState> {}

/**
 * Displays an element positioned against the select popup anchor.
 * Renders a `<div>` element.
 */
export function SelectArrow(props: SelectArrowProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    ctx.setArrowElement(node)
    return () => {
      ctx.setArrowElement(undefined)
    }
  })

  const state = (): SelectArrowState => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    uncentered: false,
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectArrowState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
      aria-hidden="true"
      data-open={ctx.open() ? '' : undefined}
      data-closed={ctx.open() ? undefined : ''}
      data-side={ctx.side()}
      data-align={ctx.align()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace SelectArrow {
  export type Props = SelectArrowProps
  export type State = SelectArrowState
}
