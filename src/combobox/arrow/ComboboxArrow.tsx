import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useComboboxPositionerContext } from '../positioner/ComboboxPositionerContext'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxArrowState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * Indicates which side the popup is positioned relative to the trigger.
   */
  side: Side
  /**
   * Indicates how the popup is aligned relative to the specified side.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface ComboboxArrowProps extends BaseUIComponentProps<'div', ComboboxArrowState> {}

/**
 * Displays an element positioned against the combobox anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxArrow(props: ComboboxArrowProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const posCtx = useComboboxPositionerContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    posCtx.setArrowElement(node)
    return () => {
      if (posCtx.arrowRef.current === node) {
        posCtx.setArrowElement(undefined)
      }
    }
  })

  const state: ComboboxArrowState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return posCtx.side()
    },
    get align() {
      return posCtx.align()
    },
    get uncentered() {
      return posCtx.arrowUncentered()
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
      data-closed={!ctx.open() ? '' : undefined}
      data-side={posCtx.side()}
      data-align={posCtx.align()}
      data-uncentered={posCtx.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state) : props.class}
      style={typeof props.style === 'function' ? props.style(state) : props.style}
    />
  )
}

export namespace ComboboxArrow {
  export type State = ComboboxArrowState
  export type Props = ComboboxArrowProps
}
