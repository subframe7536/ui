import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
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

  const state: PopoverArrowState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get uncentered() {
      return positioner.arrowUncentered()
    },
  }

  const baseStyle = (): JSX.CSSProperties => {
    const arrowStyles = positioner.arrowStyles()
    return {
      ...arrowStyles,
    }
  }

  const rest = omit(props, 'ref')

  return (
    <Render
      defaultTag="div"
      state={state}
      aria-hidden="true"
      data-open={ctx.open() ? '' : undefined}
      data-closed={ctx.open() ? undefined : ''}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-uncentered={positioner.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      baseStyle={baseStyle()}
    />
  )
}

export namespace PopoverArrow {
  export type Props = PopoverArrowProps
  export type State = PopoverArrowState
}
