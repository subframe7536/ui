import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { ensureBaseUIEvent } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, ElementPropsOf } from '../../internals/types'
import { callHandler, createId } from '../../internals/utils'
import {
  SelectItemProvider,
  useOptionalSelectGroupContext,
  useSelectContext,
} from '../root/SelectRootContext'
import type {
  SelectItemContextValue,
  SelectRootHighlightEventReason,
} from '../root/SelectRootContext'

export interface SelectItemState extends Record<string, unknown> {
  /**
   * Whether the item should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the item is selected.
   */
  selected: boolean
  /**
   * Whether the item is highlighted.
   */
  highlighted: boolean
}

export interface SelectItemProps<Value = unknown> extends BaseUIComponentProps<
  'div',
  SelectItemState
> {
  /**
   * A unique value that identifies this select item.
   */
  value: Value
  /**
   * Specifies the text label to use when the item is matched during keyboard text navigation.
   */
  label?: string | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the component renders a native `<button>` element.
   * @default false
   */
  nativeButton?: boolean | undefined
}

/**
 * An individual option in the select popup.
 * Renders a `<div>` element.
 */
export function SelectItem<Value = unknown>(props: SelectItemProps<Value>): JSX.Element {
  const ctx = useSelectContext()
  const filterCtx = ctx.filter
  const groupCtx = useOptionalSelectGroupContext()
  const id = createId(() => props.id, 'select-item')

  const disabled = (): boolean => ctx.disabled() || Boolean(props.disabled)
  const selected = (): boolean => ctx.isValueSelected(props.value)
  const highlighted = ctx.useItemHighlighted
    ? ctx.useItemHighlighted(id)
    : () => ctx.highlightedId() === id()

  function highlightSelf(reason: SelectRootHighlightEventReason = REASONS.none, event?: Event) {
    if (!ctx.open() || disabled()) {
      return
    }
    if (!untrack(highlighted)) {
      ctx.setHighlightedId(id(), reason, event)
    }
  }

  const state: SelectItemState = {
    get selected() {
      return selected()
    },
    get highlighted() {
      return highlighted()
    },
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(
    props,
    'value',
    'label',
    'disabled',
    'nativeButton',
    'ref',
    'id',
    'onFocus',
    'onMouseDown',
    'onPointerDown',
    'onPointerMove',
    'onPointerLeave',
    'onClick',
  )

  const handleMouseDown: ElementPropsOf<'div'>['onMouseDown'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onMouseDown)
    if (baseEvent.baseUIHandlerPrevented) {
      return
    }
    if (filterCtx) {
      // In a filterable select, the input holds real focus; prevent stealing it on click.
      baseEvent.preventDefault()
    }
  }

  const handleFocus: ElementPropsOf<'div'>['onFocus'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onFocus)
    if (baseEvent.baseUIHandlerPrevented) {
      return
    }
    highlightSelf(REASONS.none, baseEvent)
  }

  const handlePointerDown: ElementPropsOf<'div'>['onPointerDown'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onPointerDown)
    if (baseEvent.baseUIHandlerPrevented) {
      return
    }
    if (filterCtx) {
      filterCtx.setKeyboardModality(false)
    }
    highlightSelf(REASONS.pointer, baseEvent)
  }

  const handlePointerMove: ElementPropsOf<'div'>['onPointerMove'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onPointerMove)
    if (
      baseEvent.baseUIHandlerPrevented ||
      baseEvent.pointerType === 'touch' ||
      !ctx.highlightItemOnHover()
    ) {
      return
    }
    if (filterCtx) {
      filterCtx.setKeyboardModality(false)
    }
    highlightSelf(REASONS.pointer, baseEvent)
  }

  const handlePointerLeave: ElementPropsOf<'div'>['onPointerLeave'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onPointerLeave)
    if (
      baseEvent.baseUIHandlerPrevented ||
      !ctx.open() ||
      !ctx.highlightItemOnHover() ||
      baseEvent.pointerType === 'touch' ||
      !untrack(highlighted) ||
      filterCtx?.autoHighlight() === 'always'
    ) {
      return
    }
    const relatedTarget = baseEvent.relatedTarget
    if (
      relatedTarget instanceof Node &&
      untrack(ctx.items).some((item) => item.element()?.contains(relatedTarget))
    ) {
      return
    }
    ctx.setHighlightedId(undefined, REASONS.pointer, baseEvent)
  }

  const handleClick: ElementPropsOf<'div'>['onClick'] = (event) => {
    const baseEvent = ensureBaseUIEvent(event)
    callHandler(baseEvent, props.onClick)
    if (baseEvent.baseUIHandlerPrevented || disabled() || ctx.readOnly()) {
      return
    }
    highlightSelf(REASONS.pointer, baseEvent)
    const details = createChangeEventDetails(
      REASONS.itemPress,
      baseEvent,
      baseEvent.currentTarget as Element,
    )
    ctx.selectValue(props.value, details)
    if (!details.isCanceled && !ctx.multiple()) {
      ctx.setOpen(
        false,
        createChangeEventDetails(REASONS.itemPress, baseEvent, baseEvent.currentTarget as Element),
      )
    }
  }

  // Fast path for standard (non-filterable) Select: avoid per-item signals, mount-time
  // textContent measurements, registration effects, and redundant <Show> scopes.
  let providerValue: SelectItemContextValue
  let bindRef: (node: HTMLElement) => void
  let visible: (() => boolean) | undefined

  if (!filterCtx) {
    let elNode: HTMLElement | undefined
    let textNode: HTMLElement | undefined
    let registeredId: string | undefined
    let unregisterItem: (() => void) | undefined

    const setTextElement = (node: HTMLElement | undefined): void => {
      textNode = node
    }

    const resolvedLabel = (): string => {
      if (props.label !== undefined) {
        return props.label
      }
      const text = textNode?.textContent?.trim()
      if (text) {
        return text
      }
      const measured = elNode?.textContent?.trim()
      return measured || String(props.value)
    }

    const registerCurrent = (node: HTMLElement, itemId: string): void => {
      unregisterItem?.()
      registeredId = itemId
      unregisterItem = ctx.registerItem({
        id: itemId,
        get value() {
          return props.value
        },
        label: resolvedLabel,
        disabled,
        element: () => elNode,
        textElement: () => textNode,
      })
    }

    bindRef = (node: HTMLElement): void => {
      const currentId = untrack(id)
      if (elNode === node && registeredId === currentId && unregisterItem) {
        return
      }
      elNode = node
      registerCurrent(node, currentId)
    }

    // Only track dynamic `id` updates when a consumer provides an explicit `id` prop.
    // oxlint-disable-next-line subf/solid-reactivity -- one-time check to skip per-item effect when id is auto-generated
    if (props.id !== undefined) {
      createEffect(id, (nextId) => {
        if (!elNode || nextId === registeredId) {
          return
        }
        registerCurrent(elNode, nextId)
      })
    }

    onCleanup(() => {
      unregisterItem?.()
      unregisterItem = undefined
      registeredId = undefined
      elNode = undefined
      textNode = undefined
    })

    providerValue = {
      selected,
      highlighted,
      disabled,
      setTextLabel() {},
      setTextElement,
    }
  } else {
    const [el, setEl] = createSignal<HTMLElement>()
    const [textElement, setTextElement] = createSignal<HTMLElement | undefined>(undefined)
    const [textLabel, setTextLabel] = createSignal<string>('')
    const [measuredLabel, setMeasuredLabel] = createSignal<string>('')

    createEffect(el, (node) => {
      if (!node) {
        return
      }
      const text = node.textContent?.trim() ?? ''
      if (text) {
        setMeasuredLabel(text)
      }
    })

    const itemText = (): string | undefined => {
      if (props.label !== undefined) {
        return props.label
      }
      const text = textLabel()
      if (text) {
        return text
      }
      const measured = measuredLabel()
      return measured || undefined
    }

    const itemVisible = createMemo(() => {
      if (filterCtx.isManualFilter()) {
        return true
      }
      const text = itemText()
      if (text === undefined) {
        return true
      }
      return filterCtx.matchesQuery(text)
    })
    visible = itemVisible

    const resolvedLabel = () => itemText() ?? el()?.textContent?.trim() ?? String(props.value)

    createEffect(
      () => ({ itemId: id(), value: props.value, node: el(), isVisible: itemVisible() }),
      ({ itemId, value, node, isVisible }) => {
        if (!node || !isVisible) {
          return
        }
        return ctx.registerItem({
          id: itemId,
          value,
          label: resolvedLabel,
          disabled,
          element: () => el(),
          textElement: () => textElement(),
        })
      },
    )

    if (groupCtx) {
      createEffect(itemVisible, (isVisible) => {
        if (!isVisible) {
          return
        }
        return groupCtx.registerVisibleItem()
      })
    }

    bindRef = (node: HTMLElement) => setEl(node)
    providerValue = {
      selected,
      highlighted,
      disabled,
      setTextLabel,
      setTextElement,
    }
  }

  return (
    <SelectItemProvider value={providerValue}>
      <Show when={visible?.() ?? true}>
        <Render
          defaultTag="div"
          state={state}
          role="option"
          aria-selected={selected() ? 'true' : 'false'}
          aria-disabled={disabled() ? 'true' : undefined}
          tabindex={filterCtx ? -1 : highlighted() ? 0 : -1}
          data-selected={selected()}
          data-highlighted={highlighted()}
          data-disabled={disabled()}
          {...rest}
          id={id()}
          ref={[props.ref, bindRef]}
          onMouseDown={handleMouseDown}
          onFocus={handleFocus}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
        />
      </Show>
    </SelectItemProvider>
  )
}

export namespace SelectItem {
  export type Props<Value = unknown> = SelectItemProps<Value>
  export type State = SelectItemState
}
