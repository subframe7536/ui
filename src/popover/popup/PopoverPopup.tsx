import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import {
  containFocusInContainer,
  focusContent,
  focusTrigger,
  focusWithoutScrolling,
} from '../../internals/overlay/focus'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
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
import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext'
import { usePopoverContext } from '../root/PopoverRootContext'
import type { PopoverInstantType } from '../root/PopoverRootContext'

export type PopoverFocusTarget =
  | boolean
  | HTMLElement
  | null
  | (() => HTMLElement | boolean | null | undefined | void)
  | undefined

export interface PopoverPopupState extends Record<string, unknown> {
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
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * Whether transitions should be skipped.
   */
  instant: PopoverInstantType
}

export interface PopoverPopupProps extends BaseUIComponentProps<'div', PopoverPopupState> {
  /**
   * Determines the element to focus when the popover is opened.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (first tabbable element or popup).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  initialFocus?: PopoverFocusTarget
  /**
   * Determines the element to focus when the popover is closed.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (trigger or previously focused element).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  finalFocus?: PopoverFocusTarget
}

function resolveFocusTarget(target: PopoverFocusTarget): HTMLElement | boolean | undefined {
  if (typeof target === 'function') {
    const result = target()
    if (result instanceof HTMLElement || typeof result === 'boolean') {
      return result
    }
    return undefined
  }
  if (target instanceof HTMLElement || typeof target === 'boolean') {
    return target
  }
  return undefined
}

/**
 * A container for the popover contents.
 * Renders a `<div>` element.
 */
export function PopoverPopup(props: PopoverPopupProps): JSX.Element {
  const ctx = usePopoverContext()
  const positioner = usePopoverPositionerContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setPopupId(id)
      }
    },
  )

  createEffect(el, (node) => {
    ctx.setPopupElement(node)
    if (!node) {
      return
    }
    const releaseTransition = ctx.transition.registerElement(node)
    return () => {
      releaseTransition()
      ctx.setPopupElement(undefined)
    }
  })

  // Expose --popup-width and --popup-height CSS variables when mounted.
  // Use offsetWidth/offsetHeight so CSS transforms (e.g. data-starting-style scale)
  // do not shrink the measured layout dimensions.
  createEffect(
    () => ({ node: el(), mounted: ctx.mounted() }),
    ({ node, mounted }) => {
      if (!node || !mounted) {
        return
      }
      node.style.setProperty('--popup-width', `${node.offsetWidth}px`)
      node.style.setProperty('--popup-height', `${node.offsetHeight}px`)
    },
  )

  // Focus management (skipped when opened via hover).
  let previouslyFocused: HTMLElement | undefined
  createEffect(
    () => ({ isOpen: ctx.open(), node: el(), reason: ctx.openReason() }),
    ({ isOpen, node, reason }) => {
      if (!isOpen || !node || reason === REASONS.triggerHover) {
        return
      }
      const doc = node.ownerDocument
      previouslyFocused = doc.activeElement instanceof HTMLElement ? doc.activeElement : undefined

      const resolvedInitial = resolveFocusTarget(props.initialFocus)
      if (resolvedInitial !== false) {
        if (resolvedInitial instanceof HTMLElement) {
          focusWithoutScrolling(resolvedInitial)
        } else {
          focusContent(node)
        }
      }

      return () => {
        const resolvedFinal = resolveFocusTarget(props.finalFocus)
        if (resolvedFinal === false) {
          return
        }
        if (resolvedFinal instanceof HTMLElement) {
          focusWithoutScrolling(resolvedFinal)
          return
        }
        const trigger = untrack(ctx.triggerElement)
        if (trigger && focusTrigger(trigger)) {
          return
        }
        if (previouslyFocused && previouslyFocused.isConnected) {
          focusWithoutScrolling(previouslyFocused)
        }
      }
    },
  )

  // Escape key & outside-press dismissal.
  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument

      const releaseKeyDown = attachEventListener(doc, 'keydown', (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) {
          return
        }
        if (!isTopOverlay(ctx.layerEntry)) {
          return
        }
        const details = ctx.createEventDetails(
          REASONS.escapeKey,
          event,
          untrack(ctx.triggerElement),
        )
        ctx.setOpen(false, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      })

      const outsidePress = createOutsidePressHandlers({
        isEnabled: () => isTopOverlay(ctx.layerEntry),
        isInside: (target) => isInsideOverlayLayer(ctx.layerEntry, target),
        onPress: (event) => {
          ctx.setOpen(
            false,
            ctx.createEventDetails(REASONS.outsidePress, event, untrack(ctx.triggerElement)),
          )
        },
      })

      const releasePointerDown = attachEventListener(
        doc,
        'pointerdown',
        outsidePress.pointerdown,
        true,
      )
      const releasePointerMove = attachEventListener(
        doc,
        'pointermove',
        outsidePress.pointermove,
        true,
      )
      const releasePointerUp = attachEventListener(doc, 'pointerup', outsidePress.pointerup, true)
      const releasePointerCancel = attachEventListener(
        doc,
        'pointercancel',
        outsidePress.pointercancel,
        true,
      )

      return () => {
        releaseKeyDown()
        releasePointerDown()
        releasePointerMove()
        releasePointerUp()
        releasePointerCancel()
        outsidePress.dispose()
      }
    },
  )

  const state = (): PopoverPopupState => ({
    open: ctx.open(),
    side: positioner.side(),
    align: positioner.align(),
    transitionStatus: ctx.transitionStatus(),
    instant: ctx.instantType(),
  })

  const rest = omit(
    props,
    'render',
    'initialFocus',
    'finalFocus',
    'class',
    'style',
    'ref',
    'onKeyDown',
    'onMouseEnter',
    'onMouseLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: PopoverPopupState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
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
      id={props.id ?? ctx.popupId()}
      role="dialog"
      hidden={!ctx.mounted() ? true : undefined}
      aria-labelledby={ctx.titleId()}
      aria-describedby={ctx.descriptionId()}
      tabindex={-1}
      {...ctx.transition.dataAttrs}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        const modal = ctx.modal()
        const shouldTrapFocus = modal === 'trap-focus' || (modal === true && ctx.hasClosePart())
        if (event.key === 'Tab' && shouldTrapFocus) {
          const node = el()
          if (node) {
            containFocusInContainer(event, node)
          }
        }
      })}
      onMouseEnter={composeHandlers(props.onMouseEnter, () => {
        ctx.cancelHoverClose()
      })}
      onMouseLeave={composeHandlers(props.onMouseLeave, (event) => {
        const hoverConfig = untrack(ctx.activeHoverConfig)
        if (!hoverConfig.openOnHover) {
          return
        }
        const triggerEl = untrack(ctx.triggerElement)
        const related = event.relatedTarget
        if (triggerEl && isNode(related) && containsComposed(triggerEl, related)) {
          return
        }
        ctx.scheduleHoverClose(hoverConfig.closeDelay, event)
      })}
    />
  )
}

export namespace PopoverPopup {
  export type Props = PopoverPopupProps
  export type State = PopoverPopupState
}
