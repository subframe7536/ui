import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createPopupViewport } from '../../internals/overlay/popup-viewport'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext'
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
  const positioner = usePopoverPositionerContext()

  const viewport = createPopupViewport({
    open: ctx.open,
    mounted: ctx.mounted,
    activeTriggerId: ctx.activeTriggerId,
    triggerElement: ctx.triggerElement,
    activationDirection: ctx.activationDirection,
    payload: ctx.payload,
    popupElement: ctx.popupElement,
    positionerElement: ctx.positionerElement,
    side: positioner.side,
    children: () => props.children,
  })

  const state: PopoverViewportState = {
    get activationDirection() {
      return viewport.activationDirection()
    },
    get transitioning() {
      return viewport.transitioning()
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
      data-activation-direction={viewport.activationDirection()}
      data-transitioning={viewport.transitioning() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
    >
      {viewport.renderChildren()}
    </Render>
  )
}

export namespace PopoverViewport {
  export type Props = PopoverViewportProps
  export type State = PopoverViewportState
}
