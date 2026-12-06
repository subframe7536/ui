import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useTooltipPositionerContext } from '../positioner/TooltipPositionerContext'
import { useTooltipRootContext } from '../root/TooltipRootContext'
import type { TooltipInstantType } from '../root/TooltipRootContext'

export interface TooltipArrowState extends Record<string, unknown> {
  /**
   * Whether the tooltip is currently open.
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
  /**
   * Whether transitions should be skipped.
   */
  instant: TooltipInstantType
}

export interface TooltipArrowProps extends BaseUIComponentProps<'div', TooltipArrowState> {}

/**
 * Displays an element positioned against the tooltip anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipArrow(props: TooltipArrowProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const positioner = useTooltipPositionerContext()

  const baseStyle = (): JSX.CSSProperties => {
    const arrowStyles = positioner.arrowStyles()
    return {
      ...arrowStyles,
    }
  }

  const rest = omit(props, 'ref')

  const state: TooltipArrowState = {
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
    get instant() {
      return ctx.instantType()
    },
  }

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
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, positioner.arrowRef]}
      baseStyle={baseStyle()}
    />
  )
}

export namespace TooltipArrow {
  export type State = TooltipArrowState
  export type Props = TooltipArrowProps
}
