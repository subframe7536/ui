import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createPopupViewport } from '../../internals/overlay/popup-viewport'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useTooltipPositionerContext } from '../positioner/TooltipPositionerContext'
import { useTooltipRootContext } from '../root/TooltipRootContext'
import type { TooltipInstantType } from '../root/TooltipRootContext'

export interface TooltipViewportState extends Record<string, unknown> {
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
  instant: TooltipInstantType
}

export interface TooltipViewportProps extends BaseUIComponentProps<'div', TooltipViewportState> {
  /**
   * The content to render inside the transition container.
   */
  children?: JSX.Element
}

export function TooltipViewport(props: TooltipViewportProps): JSX.Element {
  const ctx = useTooltipRootContext()
  // Ensure Viewport is rendered inside Positioner (matching Base UI context requirement).
  const positioner = useTooltipPositionerContext()

  const viewport = createPopupViewport({
    open: ctx.open,
    mounted: ctx.mounted,
    activeTriggerId: ctx.activeTriggerId,
    triggerElement: ctx.triggerElement,
    previousTriggerRect: ctx.previousTriggerRect,
    payload: ctx.payload,
    popupElement: ctx.popupElement,
    positionerElement: ctx.positionerElement,
    side: positioner.side,
    children: () => props.children,
  })

  const rest = omit(props, 'ref', 'children')

  const state: TooltipViewportState = {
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

  return (
    <Render
      defaultTag="div"
      state={state}
      data-activation-direction={viewport.activationDirection()}
      data-transitioning={viewport.transitioning() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
      ref={props.ref}
    >
      {viewport.renderChildren()}
    </Render>
  )
}

export namespace TooltipViewport {
  export type Props = TooltipViewportProps
  export type State = TooltipViewportState
}
