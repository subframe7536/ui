import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useComboboxRootContext } from '../root/ComboboxRootContext'
import { useListEmpty } from '../utils/parts'

export interface ComboboxPopupState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * Indicates which side the popup is positioned relative to the trigger.
   */
  side: Side
  /**
   * Indicates how the popup is aligned relative to the specified side.
   */
  align: Align
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
  /**
   * Whether the anchor element is hidden.
   */
  anchorHidden: boolean
  /**
   * Whether the items list is empty.
   */
  empty: boolean
  /**
   * Whether CSS transitions should be disabled.
   */
  instant: 'click' | 'dismiss' | undefined
}

export interface ComboboxPopupProps extends BaseUIComponentProps<'div', ComboboxPopupState> {
  /**
   * Determines the element to focus when the popup is opened.
   */
  initialFocus?:
    | boolean
    | { current: HTMLElement | null }
    | ((interactionType: string) => HTMLElement | null | boolean | void)
    | undefined
  /**
   * Determines the element to focus when the popup is closed.
   */
  finalFocus?:
    | boolean
    | { current: HTMLElement | null }
    | ((interactionType: string) => HTMLElement | null | boolean | void)
    | undefined
}

/**
 * A container for the list.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxPopup(props: ComboboxPopupProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const [el, setEl] = createSignal<HTMLElement>()
  const empty = createMemo(() => useListEmpty())

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setPopupId(id)
      }
    },
  )

  createEffect(
    () => ({ node: el(), inputEl: ctx.inputElement() }),
    ({ node, inputEl }) => {
      if (node && inputEl && node.contains(inputEl)) {
        ctx.setInputInsidePopup(true)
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
      if (untrack(ctx.popupElement) === node) {
        ctx.setPopupElement(undefined)
      }
    }
  })

  // Focus input/initialFocus when opened and restore finalFocus when closed
  createEffect(
    () => ({ isOpen: ctx.open(), node: el(), inside: ctx.inputInsidePopup() }),
    ({ isOpen, node, inside }) => {
      if (!isOpen || !node) {
        return
      }
      const initialFocus = props.initialFocus
      if (initialFocus !== false) {
        if (typeof initialFocus === 'function') {
          const target = initialFocus('pointer')
          if (target instanceof HTMLElement) {
            target.focus({ preventScroll: true })
          } else if (target === true && inside) {
            untrack(ctx.inputElement)?.focus({ preventScroll: true })
          }
        } else if (initialFocus && typeof initialFocus === 'object' && initialFocus.current) {
          initialFocus.current.focus({ preventScroll: true })
        } else if (inside) {
          untrack(ctx.inputElement)?.focus({ preventScroll: true })
        }
      }
      return () => {
        const finalFocus = props.finalFocus
        if (finalFocus === false) {
          return
        }
        if (typeof finalFocus === 'function') {
          const target = finalFocus('pointer')
          if (target instanceof HTMLElement) {
            target.focus({ preventScroll: true })
          }
        } else if (finalFocus && typeof finalFocus === 'object' && finalFocus.current) {
          finalFocus.current.focus({ preventScroll: true })
        }
      }
    },
  )

  // Escape key and outside-press dismissal
  createEffect(
    () => ({ isOpen: ctx.open() && !ctx.inline(), node: el() }),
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
          'escape-key',
          event,
          untrack(ctx.triggerElement) ?? untrack(ctx.inputElement),
        )
        ctx.setOpen(false, details)
        if (!details.isCanceled && !details.isPropagationAllowed) {
          event.stopPropagation()
        }
      })

      const outsidePress = createOutsidePressHandlers({
        isEnabled: () => isTopOverlay(ctx.layerEntry),
        isInside: (target) =>
          isInsideOverlayLayer(ctx.layerEntry, target) ||
          Boolean(target instanceof Node && untrack(ctx.clearElement)?.contains(target)),
        onPress: (event) => {
          ctx.setOpen(
            false,
            createChangeEventDetails(
              'outside-press',
              event,
              untrack(ctx.triggerElement) ?? untrack(ctx.inputElement),
            ),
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

  const state = (): ComboboxPopupState => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    transitionStatus: ctx.transitionStatus(),
    anchorHidden: ctx.anchorHidden(),
    empty: empty(),
    instant: undefined,
  })

  const rest = omit(props, 'render', 'id', 'initialFocus', 'finalFocus', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ComboboxPopupState) => JSX.Element)(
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
      role={ctx.inputInsidePopup() ? 'dialog' : undefined}
      tabindex={props.tabindex ?? -1}
      {...ctx.transition.dataAttrs}
      data-side={ctx.side()}
      data-align={ctx.align()}
      data-anchor-hidden={ctx.anchorHidden() ? '' : undefined}
      data-empty={empty() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace ComboboxPopup {
  export type State = ComboboxPopupState
  export type Props = ComboboxPopupProps
}
