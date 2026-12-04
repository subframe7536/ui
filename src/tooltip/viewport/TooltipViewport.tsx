import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

function computeActivationDirection(
  prevRect: DOMRect | undefined,
  nextRect: DOMRect | undefined,
): string | undefined {
  if (!prevRect || !nextRect) {
    return undefined
  }
  const prevCenterX = prevRect.left + prevRect.width / 2
  const prevCenterY = prevRect.top + prevRect.height / 2
  const nextCenterX = nextRect.left + nextRect.width / 2
  const nextCenterY = nextRect.top + nextRect.height / 2

  const dx = nextCenterX - prevCenterX
  const dy = nextCenterY - prevCenterY
  const tokens: Array<string> = []

  if (dx > 0) {
    tokens.push('right')
  } else if (dx < 0) {
    tokens.push('left')
  }

  if (dy > 0) {
    tokens.push('down')
  } else if (dy < 0) {
    tokens.push('up')
  }

  return tokens.length > 0 ? tokens.join(' ') : undefined
}

/**
 * A viewport for displaying content transitions.
 * This component is only required if one popup can be opened by multiple triggers, its content
 * changes based on the trigger, and switching between them is animated.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipViewport(props: TooltipViewportProps): JSX.Element {
  const ctx = useTooltipRootContext()
  // Ensure Viewport is rendered inside Positioner (matching Base UI context requirement).
  useTooltipPositionerContext()

  const [activationDirection, setActivationDirection] = createSignal<string | undefined>(undefined)
  const [transitioning, setTransitioning] = createSignal(false)

  let lastTriggerId: string | null = untrack(ctx.activeTriggerId)

  createEffect(
    () => ({ id: ctx.activeTriggerId(), el: ctx.triggerElement(), isOpen: ctx.open() }),
    ({ id, el, isOpen }) => {
      if (!isOpen) {
        setActivationDirection(undefined)
        setTransitioning(false)
        lastTriggerId = null
        return
      }
      if (lastTriggerId !== null && id !== null && id !== lastTriggerId && el) {
        const dir = computeActivationDirection(
          untrack(ctx.previousTriggerRect),
          el.getBoundingClientRect(),
        )
        setActivationDirection(dir)
        setTransitioning(false)
      }
      lastTriggerId = id
    },
  )

  const state = (): TooltipViewportState => ({
    activationDirection: activationDirection(),
    transitioning: transitioning(),
    instant: ctx.instantType(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'children')

  const reactiveState: TooltipViewportState = {
    get activationDirection() {
      return activationDirection()
    },
    get transitioning() {
      return transitioning()
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TooltipViewportState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Render
      data-activation-direction={activationDirection()}
      data-transitioning={transitioning() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
      ref={props.ref}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    >
      <div data-current="">{props.children}</div>
    </Render>
  )
}

export namespace TooltipViewport {
  export type Props = TooltipViewportProps
  export type State = TooltipViewportState
}
