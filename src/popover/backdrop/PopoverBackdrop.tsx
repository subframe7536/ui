import type { JSX } from '@solidjs/web'

import { FloatingBackdrop } from '../../internals/overlay/positioner'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePopoverContext } from '../root/PopoverRootContext'

export interface PopoverBackdropState extends Record<string, unknown> {
  /**
   * Whether the popover is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface PopoverBackdropProps extends BaseUIComponentProps<'div', PopoverBackdropState> {}

/**
 * An overlay displayed beneath the popover.
 * Renders a `<div>` element.
 */
export function PopoverBackdrop(props: PopoverBackdropProps): JSX.Element {
  const ctx = usePopoverContext()

  const state: PopoverBackdropState = {
    get open() {
      return ctx.open()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  return (
    <FloatingBackdrop
      mounted={ctx.mounted}
      transition={ctx.transition}
      pointerEventsNone={() => ctx.openReason() === REASONS.triggerHover}
      state={state}
      backdropProps={props}
    />
  )
}

export namespace PopoverBackdrop {
  export type Props = PopoverBackdropProps
  export type State = PopoverBackdropState
}
