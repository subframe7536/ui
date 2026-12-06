import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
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
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useDialogContext } from '../root/DialogRootContext'

const COMPOSITE_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'])

export type FocusTarget =
  | boolean
  | HTMLElement
  | null
  | (() => HTMLElement | null | undefined)
  | undefined

export interface DialogPopupState extends Record<string, unknown> {
  /**
   * Whether the dialog is currently open.
   */
  open: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * Whether the dialog is nested within a parent dialog.
   */
  nested: boolean
  /**
   * Whether the dialog has nested dialogs open.
   */
  nestedDialogOpen: boolean
}

export interface DialogPopupProps extends BaseUIComponentProps<'div', DialogPopupState> {
  /**
   * Determines the element to focus when the dialog is opened.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (first tabbable element or popup).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  initialFocus?: FocusTarget
  /**
   * Determines the element to focus when the dialog is closed.
   *
   * - `false`: Do not move focus.
   * - `true`: Move focus based on the default behavior (trigger or previously focused element).
   * - `HTMLElement` or getter: Move focus to the specified element.
   */
  finalFocus?: FocusTarget
}

function resolveTarget(target: FocusTarget): HTMLElement | undefined {
  if (typeof target === 'function') {
    return target() ?? undefined
  }
  if (target instanceof HTMLElement) {
    return target
  }
  return undefined
}

/**
 * A container for the dialog contents.
 * Renders a `<div>` element.
 */
export function DialogPopup(props: DialogPopupProps): JSX.Element {
  const ctx = useDialogContext()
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

  createEffect(
    () => ({ node: el(), count: ctx.nestedOpenDialogCount() }),
    ({ node, count }) => {
      if (!node) {
        return
      }
      if (count > 0) {
        node.style.setProperty('--nested-dialogs', String(count))
      } else {
        node.style.removeProperty('--nested-dialogs')
      }
    },
  )

  let previouslyFocused: HTMLElement | undefined
  createEffect(
    () => ({ isOpen: ctx.open(), node: el() }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const doc = node.ownerDocument
      previouslyFocused = doc.activeElement instanceof HTMLElement ? doc.activeElement : undefined

      if (props.initialFocus !== false) {
        const custom = resolveTarget(props.initialFocus)
        if (custom) {
          focusWithoutScrolling(custom)
        } else {
          focusContent(node)
        }
      }

      return () => {
        if (props.finalFocus === false) {
          return
        }
        const customFinal = resolveTarget(props.finalFocus)
        if (customFinal) {
          focusWithoutScrolling(customFinal)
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
        const details = createChangeEventDetails(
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
        isEnabled: () => !ctx.disablePointerDismissal() && isTopOverlay(ctx.layerEntry),
        isInside: (target) =>
          isInsideOverlayLayer(ctx.layerEntry, target) || ctx.hasMatchingTrigger(target),
        pressEvent: () => {
          if (ctx.backdropElement() || ctx.modal() === true) {
            return 'intentional'
          }
          return {
            mouse: ctx.modal() === 'trap-focus' ? 'sloppy' : 'intentional',
            touch: 'sloppy',
          }
        },
        onPress: (event) => {
          if (ctx.isSuppressedOutsideClick(event)) {
            return
          }
          ctx.setOpen(
            false,
            createChangeEventDetails(REASONS.outsidePress, event, untrack(ctx.triggerElement)),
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
      const releaseClick = attachEventListener(doc, 'click', outsidePress.click, false)

      return () => {
        releaseKeyDown()
        releasePointerDown()
        releasePointerMove()
        releasePointerUp()
        releasePointerCancel()
        releaseClick()
        outsidePress.dispose()
      }
    },
  )

  const state = (): DialogPopupState => ({
    open: ctx.open(),
    transitionStatus: ctx.transitionStatus(),
    nested: ctx.nested(),
    nestedDialogOpen: ctx.nestedOpenDialogCount() > 0,
  })

  const rest = omit(
    props,
    'id',
    'render',
    'initialFocus',
    'finalFocus',
    'class',
    'style',
    'ref',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: DialogPopupState) => JSX.Element)(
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
      role={ctx.role()}
      hidden={!ctx.mounted() ? true : undefined}
      aria-modal={ctx.modal() === true ? 'true' : undefined}
      aria-labelledby={ctx.titleId()}
      aria-describedby={ctx.descriptionId()}
      tabindex={-1}
      {...ctx.transition.dataAttrs}
      data-nested={ctx.nested() ? '' : undefined}
      data-nested-dialog-open={ctx.nestedOpenDialogCount() > 0 ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (COMPOSITE_KEYS.has(event.key)) {
          event.stopPropagation()
        }
        if (event.key === 'Tab' && ctx.modal() !== false) {
          const node = el()
          if (node) {
            containFocusInContainer(event, node)
          }
        }
      })}
    />
  )
}

export namespace DialogPopup {
  export type Props = DialogPopupProps
  export type State = DialogPopupState
}
