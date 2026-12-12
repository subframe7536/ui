import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { createElementSetterRef } from '../../internals/element-ref'
import { composeHandlers } from '../../internals/events'
import { createOverlayDismissal } from '../../internals/overlay/dismissal'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import {
  containFocusInContainer,
  focusContent,
  focusTrigger,
  focusWithoutScrolling,
} from '../../internals/overlay/focus'
import {
  FocusGuard,
  createTriggerFocusGuards,
  focusEdgeTabbable,
  isOutsideFocusEvent,
} from '../../internals/overlay/focus-guards'
import { isInsideOverlayLayer } from '../../internals/overlay/overlay-stack'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { TransitionStatus } from '../../internals/transition-status'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { usePopoverPositionerContext } from '../positioner/PopoverPositionerContext'
import { usePopoverContext } from '../root/PopoverRootContext'
import type {
  PopoverInstantType,
  PopoverRootChangeEventDetails,
  PopoverRootChangeEventReason,
} from '../root/PopoverRootContext'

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
function isFocusableOutsideTarget(target: EventTarget | null): boolean {
  if (!isNode(target)) {
    return false
  }
  let current: Node | null = target
  while (current) {
    if (current.nodeType === 1) {
      const element = current as HTMLElement
      const tag = element.tagName
      if (
        (tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') &&
        !(element as HTMLButtonElement).disabled
      ) {
        return true
      }
      if (tag === 'A' && element.hasAttribute('href')) {
        return true
      }
      const tabIndexAttr = element.getAttribute('tabindex')
      if (tabIndexAttr !== null && Number(tabIndexAttr) >= 0) {
        return true
      }
      if (element.isContentEditable) {
        return true
      }
    }
    current = current.parentNode
  }
  return false
}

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

  const transitionRef = ctx.transition.createElementRef()
  const popupRef = createElementSetterRef(ctx.setPopupElement)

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
  let dismissedToOutsideFocusable = false
  createEffect(
    () => ({ isOpen: ctx.open(), node: el(), reason: ctx.openReason() }),
    ({ isOpen, node, reason }) => {
      if (!isOpen || !node || reason === REASONS.triggerHover) {
        return
      }
      dismissedToOutsideFocusable = false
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
        const skipRestoreForOutsideTarget = dismissedToOutsideFocusable
        dismissedToOutsideFocusable = false
        const resolvedFinal = resolveFocusTarget(props.finalFocus)
        if (resolvedFinal === false) {
          return
        }
        if (resolvedFinal instanceof HTMLElement) {
          focusWithoutScrolling(resolvedFinal)
          return
        }
        if (skipRestoreForOutsideTarget) {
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
  createOverlayDismissal<PopoverRootChangeEventReason, PopoverRootChangeEventDetails>({
    open: ctx.open,
    enabled: () => Boolean(el()),
    layerEntry: ctx.layerEntry,
    // If another trigger is pressed, don't close the popup; that trigger switches it instead.
    isInside: (target) =>
      isInsideOverlayLayer(ctx.layerEntry, target) || ctx.isInsideAnyTrigger(target),
    createDetails: (reason, event) =>
      ctx.createEventDetails(reason, event, untrack(ctx.triggerElement)),
    onDismiss: (reason, event, details) => {
      dismissedToOutsideFocusable =
        reason === REASONS.outsidePress && isFocusableOutsideTarget(event?.target ?? null)
      ctx.setOpen(false, details)
    },
  })

  const state: PopoverPopupState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get transitionStatus() {
      return ctx.transitionStatus()
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const rest = omit(
    props,
    'id',
    'initialFocus',
    'finalFocus',
    'ref',
    'onKeyDown',
    'onMouseEnter',
    'onMouseLeave',
  )

  const trapsFocus = (): boolean => {
    const modal = ctx.modal()
    return modal === 'trap-focus' || (modal === true && ctx.hasClosePart())
  }
  // A hover-opened popover leaves focus alone, so it renders no guards.
  const hasFocusGuards = (): boolean => ctx.open() && ctx.openReason() !== REASONS.triggerHover

  // A popover opened without a trigger interaction (e.g. `defaultOpen`) has no `triggerElement`
  // yet; the trigger that reflects the open state points at this popup with `aria-controls`.
  const resolveTrigger = (): HTMLElement | undefined => {
    const fromContext = untrack(ctx.triggerElement)
    if (fromContext) {
      return fromContext
    }
    const popup = untrack(el)
    const id = popup?.id
    if (!popup || !id) {
      return undefined
    }
    const match = popup.ownerDocument.querySelector(`[aria-controls="${CSS.escape(id)}"]`)
    return match instanceof HTMLElement ? match : undefined
  }

  const triggerGuards = createTriggerFocusGuards({
    triggerElement: resolveTrigger,
    positionerElement: ctx.positionerElement,
    close(event, guard) {
      ctx.setOpen(false, ctx.createEventDetails(REASONS.focusOut, event, guard))
    },
    focusPopupStart() {
      focusEdgeTabbable(untrack(el), 1)
    },
  })

  function handleStartGuardFocus(event: FocusEvent): void {
    const popup = untrack(el)
    if (untrack(trapsFocus)) {
      focusEdgeTabbable(popup, -1)
    } else if (popup && !isOutsideFocusEvent(event, popup)) {
      // Shift+Tab from the start of the popup returns to the trigger.
      resolveTrigger()?.focus()
    } else {
      focusEdgeTabbable(popup, 1)
    }
  }

  function handleEndGuardFocus(event: FocusEvent): void {
    const popup = untrack(el)
    if (untrack(trapsFocus)) {
      focusEdgeTabbable(popup, 1)
    } else if (popup && !isOutsideFocusEvent(event, popup)) {
      // Tab past the end of the popup continues after the trigger, as if it followed it.
      triggerGuards.closeAndFocus(event, 1, resolveTrigger())
    } else {
      focusEdgeTabbable(popup, -1)
    }
  }

  return (
    <>
      <Show when={hasFocusGuards()}>
        <FocusGuard type="inside" onFocus={handleStartGuardFocus} />
      </Show>
      <Render
        defaultTag="div"
        state={state}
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
        ref={[props.ref, transitionRef, popupRef, (node) => setEl(node)]}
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
      <Show when={hasFocusGuards()}>
        <FocusGuard type="inside" onFocus={handleEndGuardFocus} />
      </Show>
    </>
  )
}

export namespace PopoverPopup {
  export type Props = PopoverPopupProps
  export type State = PopoverPopupState
}
