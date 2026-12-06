import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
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

  const state: SelectArrowState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return ctx.side()
    },
    get align() {
      return ctx.align()
    },
    get uncentered() {
      return false
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={state}
      aria-hidden="true"
      data-open={ctx.open() ? '' : undefined}
      data-closed={ctx.open() ? undefined : ''}
      data-side={ctx.side()}
      data-align={ctx.align()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace SelectArrow {
  export type Props = SelectArrowProps
  export type State = SelectArrowState
}
