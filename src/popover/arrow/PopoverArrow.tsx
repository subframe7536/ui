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

import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext'
import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverArrowState extends Record<string, unknown> {
  /**
   * Whether the popover is currently open.
   */
  open: boolean
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface PopoverArrowProps extends BaseUIComponentProps<'div', PopoverArrowState> {}

/**
 * Displays an element positioned against the popover anchor.
 * Renders a `<div>` element.
 */
export function PopoverArrow(props: PopoverArrowProps): JSX.Element {
  const ctx = usePopoverContext()
  const positioner = usePopoverPositionerContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(el, (node) => {
    positioner.setArrowElement(node)
    return () => {
      positioner.setArrowElement(undefined)
    }
  })

  const state = (): PopoverArrowState => ({
    open: ctx.open(),
    side: positioner.side(),
    align: positioner.align(),
    uncentered: positioner.arrowUncentered(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const arrowStyles = positioner.arrowStyles()
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:absolute;${userStyle}`
    }
    return {
      ...arrowStyles,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PopoverArrowState) => JSX.Element)(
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
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-uncentered={positioner.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace PopoverArrow {
  export type Props = PopoverArrowProps
  export type State = PopoverArrowState
}
