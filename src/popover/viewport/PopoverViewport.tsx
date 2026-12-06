import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { useOverlayPositionerContext } from '../../internals/overlay/floating-context'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePopoverContext } from '../root/PopoverRootContext'
import type { PopoverInstantType } from '../root/PopoverRootContext'

export interface PopoverViewportState extends Record<string, unknown> {
  /**
   * The activation direction of the transitioned content.
   */
  activationDirection: string | undefined
  /**
   * Whether the viewport is currently transitioning between contents.
   */
  transitioning: boolean
  /**
   * Present if animations should be instant.
   */
  instant: PopoverInstantType
}

export interface PopoverViewportProps extends BaseUIComponentProps<'div', PopoverViewportState> {
  /**
   * The content to render inside the transition container.
   */
  children?: JSX.Element
}

/**
 * A viewport for displaying content transitions.
 * This component is only required if one popup can be opened by multiple triggers, its content
 * changes based on the trigger, and switching between them is animated.
 * Renders a `<div>` element.
 */
export function PopoverViewport(props: PopoverViewportProps): JSX.Element {
  const ctx = usePopoverContext()
  useOverlayPositionerContext('Popover')

  const state: PopoverViewportState = {
    get activationDirection() {
      return ctx.activationDirection()
    },
    get transitioning() {
      return false
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const rest = omit(props, 'children')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-activation-direction={ctx.activationDirection()}
      data-instant={ctx.instantType()}
      {...rest}
    >
      <div data-current="">{props.children}</div>
    </Render>
  )
}

export namespace PopoverViewport {
  export type Props = PopoverViewportProps
  export type State = PopoverViewportState
}
