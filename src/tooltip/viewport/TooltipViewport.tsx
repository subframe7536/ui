import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { useOverlayPositionerContext } from '../../internals/overlay/floating-context'
import { computeActivationDirection } from '../../internals/overlay/positioner'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  useOverlayPositionerContext('Tooltip')

  const [activationDirection, setActivationDirection] = createSignal<string | undefined>(undefined)

  let lastTriggerId: string | null = untrack(ctx.activeTriggerId)

  createEffect(
    () => ({ id: ctx.activeTriggerId(), el: ctx.triggerElement(), isOpen: ctx.open() }),
    ({ id, el, isOpen }) => {
      if (!isOpen) {
        setActivationDirection(undefined)
        lastTriggerId = null
        return
      }
      if (lastTriggerId !== null && id !== null && id !== lastTriggerId && el) {
        const dir = computeActivationDirection(
          untrack(ctx.previousTriggerRect),
          el.getBoundingClientRect(),
        )
        setActivationDirection(dir)
      }
      lastTriggerId = id
    },
  )

  const rest = omit(props, 'ref', 'children')

  const state: TooltipViewportState = {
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

export namespace TooltipViewport {
  export type Props = TooltipViewportProps
  export type State = TooltipViewportState
}
