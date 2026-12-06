import type { JSX } from '@solidjs/web'

import { useOverlayPositionerContext } from '../../internals/overlay/floating-context'
import { FloatingArrow } from '../../internals/overlay/positioner'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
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
  const positioner = useOverlayPositionerContext('Popover')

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

  return <FloatingArrow owner="Popover" open={ctx.open} state={state} arrowProps={props} />
}

export namespace PopoverArrow {
  export type Props = PopoverArrowProps
  export type State = PopoverArrowState
}
