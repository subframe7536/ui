import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { containsComposed } from '../../internals/overlay/dom'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'

import { useTooltipPortalContext } from '../portal/TooltipPortalContext'
import { useTooltipPositionerContext } from '../positioner/TooltipPositionerContext'
import { useTooltipRootContext } from '../root/TooltipRootContext'
import type { TooltipInstantType } from '../root/TooltipRootContext'
import { createTooltipChangeEventDetails } from '../utils/event-details'

export interface TooltipPopupState extends Record<string, unknown> {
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
   * Whether transitions should be skipped.
   */
  instant: TooltipInstantType
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface TooltipPopupProps extends BaseUIComponentProps<'div', TooltipPopupState> {}

/**
 * A container for the tooltip contents.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipPopup(props: TooltipPopupProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const positioner = useTooltipPositionerContext()
  const keepMounted = useTooltipPortalContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const unregister = ctx.transition.registerElement(node)
    return () => {
      unregister()
      ctx.setPopupElement(undefined)
    }
  })

  const handleMouseEnter = () => {
    if (untrack(ctx.disabled) || untrack(ctx.disableHoverablePopup)) {
      return
    }
    ctx.setIsPointerInPopup(true)
    ctx.cancelPendingClose()
    ctx.stopSafePolygonTracking()
  }

  const handleMouseLeave = (event: MouseEvent) => {
    ctx.setIsPointerInPopup(false)
    if (untrack(ctx.disabled) || untrack(ctx.disableHoverablePopup)) {
      return
    }
    const trigger = untrack(ctx.triggerElement)
    const related = event.relatedTarget as Node | null
    if (trigger && related && containsComposed(trigger, related)) {
      return
    }
    const delayMs = untrack(ctx.closeDelay)
    if (delayMs > 0) {
      ctx.scheduleClose(delayMs, () => {
        if (!untrack(ctx.isPointerInPopup) && !untrack(ctx.isPointerInTrigger)) {
          ctx.setOpen(false, createTooltipChangeEventDetails(REASONS.triggerHover, event))
        }
      })
    } else {
      ctx.setOpen(false, createTooltipChangeEventDetails(REASONS.triggerHover, event))
    }
  }

  const state = (): TooltipPopupState => ({
    open: ctx.open(),
    side: positioner.side(),
    align: positioner.align(),
    instant: ctx.instantType(),
    transitionStatus: ctx.transitionStatus(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'ref', 'onMouseEnter', 'onMouseLeave')

  const reactiveState: TooltipPopupState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get instant() {
      return ctx.instantType()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TooltipPopupState) => JSX.Element)(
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
      tabindex={-1}
      hidden={keepMounted() && !ctx.mounted() ? true : undefined}
      {...ctx.transition.dataAttrs}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseEnter={composeHandlers(props.onMouseEnter, handleMouseEnter)}
      onMouseLeave={composeHandlers(props.onMouseLeave, handleMouseLeave)}
    />
  )
}

export namespace TooltipPopup {
  export type State = TooltipPopupState
  export type Props = TooltipPopupProps
}
