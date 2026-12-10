import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import { useOverlayPositionerContext } from '../../internals/overlay/floating-context'
import { computeActivationDirection } from '../../internals/overlay/positioner'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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

export function PreviewCardViewport(props: PreviewCardViewportProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  // Ensure Viewport is rendered inside Positioner (matching Base UI context requirement).
  useOverlayPositionerContext('PreviewCard')

  const activationDirectionState = createMemo<{
    lastTriggerId: string | null
    direction: string | undefined
  }>((prev) => {
    const id = ctx.activeTriggerId()
    const el = ctx.triggerElement()
    const isOpen = ctx.open()

    if (!isOpen) {
      return { lastTriggerId: null, direction: undefined }
    }

    const lastTriggerId = prev ? prev.lastTriggerId : id
    let direction = prev?.direction

    if (lastTriggerId !== null && id !== null && id !== lastTriggerId && el) {
      direction = computeActivationDirection(
        untrack(ctx.previousTriggerRect),
        el.getBoundingClientRect(),
      )
    }

    return { lastTriggerId: id, direction }
  })

  const activationDirection = (): string | undefined => activationDirectionState().direction

  const rest = omit(props, 'ref', 'children')

  const state: PreviewCardViewportState = {
    get activationDirection() {
      return activationDirection()
    },
    get transitioning() {
      return false
    },
    get instant() {
      return ctx.instantType()
    },
  }

  return (
    <Render
      defaultTag="div"
      state={state}
      data-activation-direction={activationDirection()}
      data-instant={ctx.instantType()}
      {...rest}
      ref={props.ref}
    >
      <div data-current="">{props.children}</div>
    </Render>
  )
}

export namespace PreviewCardViewport {
  export type Props = PreviewCardViewportProps
  export type State = PreviewCardViewportState
}
