import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { composeHandlers } from '../../internals/events'
import { focusTrigger, focusWithoutScrolling } from '../../internals/overlay/focus'
import { createOutsidePressHandlers } from '../../internals/overlay/outside-press'
import { isInsideOverlayLayer, isTopOverlay } from '../../internals/overlay/overlay-stack'
import { scrollIntoViewWithin } from '../../internals/overlay/scroll-into-view'
import { REASONS } from '../../internals/reasons'
import type { TransitionStatus } from '../../internals/transition-status'
import { createTypeahead } from '../../internals/typeahead'
import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useOptionalSelectFilterContext } from '../filter-provider/SelectFilterProviderContext'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectPopupState extends Record<string, unknown> {
  open: boolean
  side: Side | 'none'
  align: Align
  instant: 'click' | 'dismiss' | undefined
  transitionStatus: TransitionStatus
}

export interface SelectPopupProps extends BaseUIComponentProps<'div', SelectPopupState> {
  /**
   * Determines the element to focus when the select popup is closed.
   */
  finalFocus?: boolean | HTMLElement | (() => HTMLElement | null | undefined) | undefined
}

const LIST_FUNCTIONAL_STYLES: JSX.CSSProperties = {
  position: 'relative',
  'max-height': '100%',
  'overflow-x': 'hidden',
  'overflow-y': 'auto',
}

/**
 * A container for the select list.
 * Renders a `<div>` element.
 */
export function SelectPopup(props: SelectPopupProps): JSX.Element {
  const ctx = useSelectContext()
  const filterCtx = useOptionalSelectFilterContext() ?? null
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => ({ id: props.id, hasExplicitList: ctx.hasExplicitList() }),
    ({ id, hasExplicitList }) => {
      if (typeof id === 'string' && id && !hasExplicitList) {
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

  function highlightItem(
    itemId: string,
    itemEl: HTMLElement | undefined,
    reason: 'keyboard' | 'pointer' | 'none' = REASONS.none,
    event?: Event,
  ) {
    ctx.setHighlightedId(itemId, reason, event)
    if (itemEl) {
      if (!filterCtx) {
        focusWithoutScrolling(itemEl)
      }
      const container = untrack(ctx.listElement) ?? untrack(el)
      if (container) {
        scrollIntoViewWithin(itemEl, container)
      }
    }
  }

  function highlightByIndex(
    index: number,
    reason: 'keyboard' | 'pointer' | 'none' = REASONS.none,
    event?: Event,
  ) {
    const list = untrack(ctx.items)
    const item = list[index]
    if (!item || untrack(item.disabled)) {
      return
    }
    highlightItem(item.id, untrack(item.element), reason, event)
  }

  let focusedInputForOpen = false
  createEffect(
    () => {
      const isOpen = ctx.open()
      const node = el()
      const list = ctx.items()
      const input = filterCtx?.inputElement()
      let initialTarget: { id: string; element: HTMLElement | undefined } | null = null
      if (isOpen && node && !filterCtx && list.length > 0 && !untrack(ctx.highlightedId)) {
        const selectedItem = list.find(
          (item) => !item.disabled() && ctx.isValueSelected(item.value),
        )
        const target = selectedItem ?? list.find((item) => !item.disabled())
        if (target) {
          initialTarget = { id: target.id, element: target.element() }
        }
      }
      return {
        isOpen,
        node,
        count: list.length,
        input,
        initialTarget,
      }
    },
    ({ isOpen, node, count, input, initialTarget }) => {
      if (!isOpen) {
        focusedInputForOpen = false
        return
      }
      if (!node) {
        return
      }
      if (filterCtx) {
        if (input && !focusedInputForOpen) {
          focusedInputForOpen = true
          focusWithoutScrolling(input)
        } else if (!input && !focusedInputForOpen) {
          focusWithoutScrolling(node)
        }
        return
      }
      if (count > 0 && !untrack(ctx.highlightedId)) {
        if (initialTarget) {
          highlightItem(initialTarget.id, initialTarget.element)
        } else {
          focusWithoutScrolling(node)
        }
      } else if (count === 0) {
        focusWithoutScrolling(node)
      }
    },
  )

  createEffect(ctx.open, (isOpen) => {
    if (!isOpen) {
      return
    }
    return () => {
      const finalFocus = untrack(() => props.finalFocus)
      if (finalFocus === false) {
        return
      }
      const target =
        typeof finalFocus === 'function'
          ? finalFocus()
          : finalFocus instanceof HTMLElement
            ? finalFocus
            : untrack(ctx.triggerElement)
      if (target) {
        focusTrigger(target)
      }
    }
  })

  createEffect(ctx.mounted, (isMounted) => {
    if (!isMounted) {
      return
    }
    return () => {
      ctx.setHighlightedId(undefined)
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
      highlightByIndex(index, REASONS.keyboard)
    },
  })

  const renderedSide = (): Side | 'none' => (ctx.alignItemWithTriggerActive() ? 'none' : ctx.side())

  const state = (): SelectPopupState => ({
    open: ctx.open(),
    side: renderedSide(),
    align: ctx.align(),
    instant: ctx.instant(),
    transitionStatus: ctx.transitionStatus(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string | undefined => {
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (!ctx.alignItemWithTriggerActive()) {
      return userStyle
    }
    if (ctx.hasExplicitList()) {
      if (typeof userStyle === 'string') {
        return `height:100%;${userStyle}`
      }
      return {
        height: '100%',
        ...userStyle,
      }
    }
    if (typeof userStyle === 'string') {
      return `position:relative;max-height:100%;overflow-x:hidden;overflow-y:auto;${userStyle}`
    }
    return {
      ...LIST_FUNCTIONAL_STYLES,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'finalFocus', 'class', 'style', 'ref', 'onKeyDown')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectPopupState) => JSX.Element)(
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
      id={filterCtx || ctx.hasExplicitList() ? props.id : (props.id ?? ctx.listId())}
      role={filterCtx ? 'dialog' : ctx.hasExplicitList() ? 'presentation' : 'listbox'}
      aria-multiselectable={
        !filterCtx && !ctx.hasExplicitList() && ctx.multiple() ? 'true' : undefined
      }
      aria-readonly={!filterCtx && !ctx.hasExplicitList() && ctx.readOnly() ? 'true' : undefined}
      aria-labelledby={
        filterCtx
          ? (props['aria-labelledby'] ?? ctx.labelId() ?? ctx.triggerElement()?.id)
          : !ctx.hasExplicitList()
            ? (props['aria-labelledby'] ?? ctx.labelId())
            : undefined
      }
      tabindex={-1}
      {...ctx.transition.dataAttrs}
      data-side={renderedSide()}
      data-align={ctx.align()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        const list = untrack(ctx.items)
        const currentId = untrack(ctx.highlightedId)
        const currentIndex = list.findIndex((item) => item.id === currentId)

        if (event.key === 'ArrowDown') {
          event.preventDefault()
          const next = findNextEnabledIndex(currentIndex, 1)
          if (next >= 0) {
            highlightByIndex(next, REASONS.keyboard, event)
          }
          return
        }

        if (event.key === 'ArrowUp') {
          event.preventDefault()
          const next = findNextEnabledIndex(currentIndex < 0 ? 0 : currentIndex, -1)
          if (next >= 0) {
            highlightByIndex(next, REASONS.keyboard, event)
          }
          return
        }

        if (event.key === 'Home') {
          event.preventDefault()
          const first = list.findIndex((item) => !item.disabled())
          if (first >= 0) {
            highlightByIndex(first, REASONS.keyboard, event)
          }
          return
        }

        if (event.key === 'End') {
          event.preventDefault()
          for (let i = list.length - 1; i >= 0; i -= 1) {
            if (!list[i]!.disabled()) {
              highlightByIndex(i, REASONS.keyboard, event)
              break
            }
          }
          return
        }

        if (event.key === 'Enter' || (event.key === ' ' && !openTypeahead.isTyping)) {
          event.preventDefault()
          const active = list[currentIndex]
          if (active && !active.disabled()) {
            const details = createChangeEventDetails(REASONS.itemPress, event, active.element())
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

        if (!filterCtx && openTypeahead.handleKeyDown(event)) {
          event.preventDefault()
        }
      })}
    />
  )
}

export namespace SelectPopup {
  export type Props = SelectPopupProps
  export type State = SelectPopupState
}
