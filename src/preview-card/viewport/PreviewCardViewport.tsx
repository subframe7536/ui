import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { createPopupViewport } from '../../internals/overlay/popup-viewport'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { usePreviewCardPositionerContext } from '../positioner/PreviewCardPositionerContext'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'
import type { PreviewCardInstantType } from '../root/PreviewCardRootContext'

export interface PreviewCardViewportState extends Record<string, unknown> {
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
  instant: PreviewCardInstantType
}

export interface PreviewCardViewportProps extends BaseUIComponentProps<
  'div',
  PreviewCardViewportState
> {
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
export function PreviewCardViewport(props: PreviewCardViewportProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  // Ensure Viewport is rendered inside Positioner (matching Base UI context requirement).
  const positioner = usePreviewCardPositionerContext()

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

  const state: PreviewCardViewportState = {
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

export namespace PreviewCardViewport {
  export type Props = PreviewCardViewportProps
  export type State = PreviewCardViewportState
}
