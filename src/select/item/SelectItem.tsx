import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { invokeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps, ElementPropsOf } from '../../internals/types'
import { createId } from '../../internals/utils'
import {
  SelectItemProvider,
  useOptionalSelectGroupContext,
  useSelectContext,
} from '../root/SelectRootContext'
import type { SelectRootHighlightEventReason } from '../root/SelectRootContext'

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
    invokeHandlers(event, props.onMouseDown, (e) => {
      if (filterCtx) {
        // In a filterable select, the input holds real focus; prevent stealing it on click.
        e.preventDefault()
      }
    })
  }

  const handleFocus: ElementPropsOf<'div'>['onFocus'] = (event) => {
    invokeHandlers(event, props.onFocus, (e) => {
      highlightSelf(REASONS.none, e)
    })
  }

  const handlePointerDown: ElementPropsOf<'div'>['onPointerDown'] = (event) => {
    invokeHandlers(event, props.onPointerDown, (e) => {
      if (filterCtx) {
        filterCtx.setKeyboardModality(false)
      }
      highlightSelf(REASONS.pointer, e)
    })
  }

  const handlePointerMove: ElementPropsOf<'div'>['onPointerMove'] = (event) => {
    invokeHandlers(event, props.onPointerMove, (e) => {
      if (e.pointerType === 'touch' || !ctx.highlightItemOnHover()) {
        return
      }
      if (filterCtx) {
        filterCtx.setKeyboardModality(false)
      }
      highlightSelf(REASONS.pointer, e)
    })
  }

  const handlePointerLeave: ElementPropsOf<'div'>['onPointerLeave'] = (event) => {
    invokeHandlers(event, props.onPointerLeave, (e) => {
      if (
        !ctx.open() ||
        !ctx.highlightItemOnHover() ||
        e.pointerType === 'touch' ||
        !untrack(highlighted) ||
        filterCtx?.autoHighlight() === 'always'
      ) {
        return
      }
      const relatedTarget = e.relatedTarget
      if (
        relatedTarget instanceof Node &&
        untrack(ctx.items).some((item) => item.element()?.contains(relatedTarget))
      ) {
        return
      }
      ctx.setHighlightedId(undefined, REASONS.pointer, e)
    })
  }

  const handleClick: ElementPropsOf<'div'>['onClick'] = (event) => {
    invokeHandlers(event, props.onClick, (e) => {
      if (disabled() || ctx.readOnly()) {
        return
      }
      highlightSelf(REASONS.pointer, e)
      const details = createChangeEventDetails(REASONS.itemPress, e, e.currentTarget as Element)
      ctx.selectValue(props.value, details)
      if (!details.isCanceled && !ctx.multiple()) {
        ctx.setOpen(
          false,
          createChangeEventDetails(REASONS.itemPress, e, e.currentTarget as Element),
        )
      }
    })
  }

  // Fast path for standard (non-filterable) Select: avoid per-item signals, mount-time
  // textContent measurements, registration effects, and redundant <Show> scopes.
  if (!filterCtx) {
    let elNode: HTMLElement | undefined
    let textElNode: HTMLElement | undefined
    let unregisterItem: (() => void) | undefined

    const resolvedLabel = (): string => {
      if (props.label !== undefined) {
        return props.label
      }
      const text = textElNode?.textContent?.trim()
      if (text) {
        return text
      }
      const measured = elNode?.textContent?.trim()
      return measured || String(props.value)
    }

    const bindElement = (node: HTMLElement): void => {
      if (elNode === node && unregisterItem) {
        return
      }
      unregisterItem?.()
      elNode = node
      unregisterItem = ctx.registerItem({
        id: untrack(id),
        get value() {
          return props.value
        },
        label: resolvedLabel,
        disabled,
        element: () => elNode,
        textElement: () => textElNode,
      })
    }

    onCleanup(() => {
      unregisterItem?.()
      unregisterItem = undefined
      elNode = undefined
      textElNode = undefined
    })

    return (
      <SelectItemProvider
        value={{
          selected,
          highlighted,
          disabled,
          setTextLabel() {},
          setTextElement(node) {
            textElNode = node
          },
        }}
      >
        <Render
          defaultTag="div"
          state={state}
          role="option"
          aria-selected={selected() ? 'true' : 'false'}
          aria-disabled={disabled() ? 'true' : undefined}
          tabindex={highlighted() ? 0 : -1}
          data-selected={selected()}
          data-highlighted={highlighted()}
          data-disabled={disabled()}
          {...rest}
          id={id()}
          ref={[props.ref, bindElement]}
          onMouseDown={handleMouseDown}
          onFocus={handleFocus}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
        />
      </SelectItemProvider>
    )
  }

  // Filterable Select path (inside <Select.FilterProvider>)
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

  const visible = createMemo(() => {
    if (filterCtx.isManualFilter()) {
      return true
    }
    const text = itemText()
    if (text === undefined) {
      return true
    }
    return filterCtx.matchesQuery(text)
  })

  const resolvedLabel = () => itemText() ?? el()?.textContent?.trim() ?? String(props.value)

  createEffect(
    () => ({ itemId: id(), value: props.value, node: el(), isVisible: visible() }),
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
    createEffect(visible, (isVisible) => {
      if (!isVisible) {
        return
      }
      return groupCtx.registerVisibleItem()
    })
  }

  return (
    <SelectItemProvider
      value={{
        selected,
        highlighted,
        disabled,
        setTextLabel,
        setTextElement,
      }}
    >
      <Show when={visible()}>
        <Render
          defaultTag="div"
          state={state}
          role="option"
          aria-selected={selected() ? 'true' : 'false'}
          aria-disabled={disabled() ? 'true' : undefined}
          tabindex={-1}
          data-selected={selected()}
          data-highlighted={highlighted()}
          data-disabled={disabled()}
          {...rest}
          id={id()}
          ref={[props.ref, (node) => setEl(node)]}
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
