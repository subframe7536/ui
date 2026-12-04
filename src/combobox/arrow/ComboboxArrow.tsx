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

  const state = (): ComboboxArrowState => ({
    open: ctx.open(),
    side: posCtx.side(),
    align: posCtx.align(),
    uncentered: posCtx.arrowUncentered(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxArrowState) => JSX.Element)(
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
      data-closed={!ctx.open() ? '' : undefined}
      data-side={posCtx.side()}
      data-align={posCtx.align()}
      data-uncentered={posCtx.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace ComboboxArrow {
  export type State = ComboboxArrowState
  export type Props = ComboboxArrowProps
}
