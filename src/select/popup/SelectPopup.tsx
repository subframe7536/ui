import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, untrack } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { focusTrigger, focusWithoutScrolling } from '../../internals/overlay/focus'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import { scrollIntoViewWithin } from '../../internals/overlay/scroll-into-view'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/state-attributes'
import { createTypeahead } from '../../internals/typeahead'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectPopupState extends Record<string, unknown> {
  open: boolean
  side: Side
  align: Align
  transitionStatus: TransitionStatus
}

export interface SelectPopupProps extends BaseUIComponentProps<'div', SelectPopupState> {}

export function SelectPopup(props: SelectPopupProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => props.id,
    (id) => {
      if (id && !ctx.hasExplicitList()) {
        ctx.setListId(id)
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

  function findNextEnabledIndex(startIndex: number, step: 1 | -1): number {
    const list = untrack(ctx.items)
    if (list.length === 0) {
      return -1
    }
    let idx = startIndex
    for (let tried = 0; tried < list.length; tried += 1) {
      idx = (idx + step + list.length) % list.length
      if (!list[idx]!.disabled()) {
        return idx
      }
    }
    return -1
  }

  function highlightByIndex(index: number) {
    const list = untrack(ctx.items)
    const item = list[index]
    if (!item || item.disabled()) {
      return
    }
    ctx.setHighlightedId(item.id)
    const itemEl = item.element()
    if (itemEl) {
      focusWithoutScrolling(itemEl)
      const popup = untrack(el)
      if (popup) {
        scrollIntoViewWithin(itemEl, popup)
      }
    }
  }

  createEffect(
    () => ({ isOpen: ctx.open(), node: el(), count: ctx.items().length }),
    ({ isOpen, node }) => {
      if (!isOpen || !node) {
        return
      }
      const list = untrack(ctx.items)
      if (list.length > 0 && !untrack(ctx.highlightedId)) {
        const selectedIndex = list.findIndex(
          (item) => !item.disabled() && ctx.isValueSelected(item.value),
        )
        const targetIndex =
          selectedIndex >= 0 ? selectedIndex : list.findIndex((item) => !item.disabled())
        if (targetIndex >= 0) {
          highlightByIndex(targetIndex)
        } else {
          focusWithoutScrolling(node)
        }
      } else if (list.length === 0) {
        focusWithoutScrolling(node)
      }
    },
  )

  createEffect(ctx.open, (isOpen) => {
    if (!isOpen) {
      return
    }
    return () => {
      ctx.setHighlightedId(undefined)
      const trigger = untrack(ctx.triggerElement)
      if (trigger) {
        focusTrigger(trigger)
      }
    }
  })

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
        isEnabled: () => isTopOverlay(ctx.layerEntry),
        isInside: (target) => isInsideOverlayLayer(ctx.layerEntry, target),
        onPress: (event) => {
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

  const openTypeahead = createTypeahead({
    items: ctx.items,
    getText: (item) => item.label(),
    isDisabled: (item) => item.disabled(),
    getActiveIndex: () => {
      const id = untrack(ctx.highlightedId)
      return untrack(ctx.items).findIndex((item) => item.id === id)
    },
    onMatch(_item, index) {
      highlightByIndex(index)
    },
  })

  const state = createMemo<SelectPopupState>(() => ({
    open: ctx.open(),
    side: ctx.side(),
    align: ctx.align(),
    transitionStatus: ctx.transitionStatus(),
  }))

  return renderBaseUIElement({
    defaultTag: 'div',
    userProps: props,
    state,
    internalRef: setEl,
    dataAttrs: {
      get 'data-open'() {
        return ctx.transition.dataAttrs['data-open']
      },
      get 'data-closed'() {
        return ctx.transition.dataAttrs['data-closed']
      },
      get 'data-starting-style'() {
        return ctx.transition.dataAttrs['data-starting-style']
      },
      get 'data-ending-style'() {
        return ctx.transition.dataAttrs['data-ending-style']
      },
      get 'data-side'() {
        return ctx.side()
      },
      get 'data-align'() {
        return ctx.align()
      },
    },
    internalProps: {
      get id() {
        return ctx.hasExplicitList() ? props.id : (props.id ?? ctx.listId())
      },
      get role() {
        return ctx.hasExplicitList() ? 'presentation' : 'listbox'
      },
      get 'aria-multiselectable'() {
        return !ctx.hasExplicitList() && ctx.multiple() ? 'true' : undefined
      },
      get 'aria-readonly'() {
        return !ctx.hasExplicitList() && ctx.readOnly() ? 'true' : undefined
      },
      get 'aria-labelledby'() {
        return !ctx.hasExplicitList() ? (props['aria-labelledby'] ?? ctx.labelId()) : undefined
      },
      tabIndex: -1,
      onKeyDown(event: KeyboardEvent) {
        const list = untrack(ctx.items)
        const currentId = untrack(ctx.highlightedId)
        const currentIndex = list.findIndex((item) => item.id === currentId)

        if (event.key === 'ArrowDown') {
          event.preventDefault()
          const next = findNextEnabledIndex(currentIndex, 1)
          if (next >= 0) {
            highlightByIndex(next)
          }
          return
        }

        if (event.key === 'ArrowUp') {
          event.preventDefault()
          const next = findNextEnabledIndex(currentIndex < 0 ? 0 : currentIndex, -1)
          if (next >= 0) {
            highlightByIndex(next)
          }
          return
        }

        if (event.key === 'Home') {
          event.preventDefault()
          const first = list.findIndex((item) => !item.disabled())
          if (first >= 0) {
            highlightByIndex(first)
          }
          return
        }

        if (event.key === 'End') {
          event.preventDefault()
          for (let i = list.length - 1; i >= 0; i -= 1) {
            if (!list[i]!.disabled()) {
              highlightByIndex(i)
              break
            }
          }
          return
        }

        if (event.key === 'Enter' || (event.key === ' ' && !openTypeahead.isTyping)) {
          event.preventDefault()
          const active = list[currentIndex]
          if (active && !active.disabled()) {
            const details = createChangeEventDetails(
              REASONS.itemPress,
              event,
              active.element(),
            )
            ctx.selectValue(active.value, details)
            if (!details.isCanceled && !ctx.multiple()) {
              ctx.setOpen(
                false,
                createChangeEventDetails(REASONS.itemPress, event, active.element()),
              )
            }
          }
          return
        }

        if (event.key === 'Tab') {
          ctx.setOpen(
            false,
            createChangeEventDetails(REASONS.focusOut, event, untrack(ctx.triggerElement)),
          )
          return
        }

        if (openTypeahead.handleKeyDown(event)) {
          event.preventDefault()
        }
      },
    },
  })
}

export namespace SelectPopup {
  export type Props = SelectPopupProps
  export type State = SelectPopupState
}
