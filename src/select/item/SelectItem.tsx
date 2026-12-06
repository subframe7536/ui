import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { useOptionalSelectFilterContext } from '../filter-provider/SelectFilterProviderContext'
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
  const filterCtx = useOptionalSelectFilterContext() ?? null
  const groupCtx = useOptionalSelectGroupContext()
  const id = createId(() => props.id, 'select-item')
  const [el, setEl] = createSignal<HTMLElement>()
  const [textElement, setTextElement] = createSignal<HTMLElement | undefined>(undefined)
  const [textLabel, setTextLabel] = createSignal<string>('')
  const [measuredLabel, setMeasuredLabel] = createSignal<string>('')

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const selected = createMemo(() => ctx.isValueSelected(props.value))
  const highlighted = createMemo(() => ctx.highlightedId() === id())

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    const text = node.textContent?.trim() ?? ''
    if (text) {
      setMeasuredLabel(text)
    }
  })

  const knownFilterText = createMemo((): string | undefined => {
    if (props.label !== undefined) {
      return props.label
    }
    const text = textLabel()
    if (text) {
      return text
    }
    const measured = measuredLabel()
    if (measured) {
      return measured
    }
    return undefined
  })

  const visible = createMemo(() => {
    if (!filterCtx || filterCtx.isManualFilter()) {
      return true
    }
    const text = knownFilterText()
    if (text === undefined) {
      return true
    }
    return filterCtx.matchesQuery(text)
  })

  function highlightSelf(reason: SelectRootHighlightEventReason = REASONS.none, event?: Event) {
    if (!ctx.open() || disabled()) {
      return
    }
    if (ctx.highlightedId() !== id()) {
      ctx.setHighlightedId(id(), reason, event)
    }
  }

  const resolvedLabel = () => {
    if (props.label !== undefined) {
      return props.label
    }
    const text = textLabel()
    if (text) {
      return text
    }
    const measured = measuredLabel()
    if (measured) {
      return measured
    }
    return el()?.textContent?.trim() ?? String(props.value)
  }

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

  const state = (): SelectItemState => ({
    selected: selected(),
    highlighted: highlighted(),
    disabled: disabled(),
  })

  const rest = omit(
    props,
    'render',
    'value',
    'label',
    'disabled',
    'nativeButton',
    'class',
    'style',
    'ref',
    'id',
    'onFocus',
    'onMouseDown',
    'onPointerDown',
    'onPointerMove',
    'onPointerLeave',
    'onClick',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectItemState) => JSX.Element)(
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
          role="option"
          aria-selected={selected() ? 'true' : 'false'}
          aria-disabled={disabled() ? 'true' : undefined}
          tabindex={filterCtx ? -1 : highlighted() ? 0 : -1}
          data-selected={selected() ? '' : undefined}
          data-highlighted={highlighted() ? '' : undefined}
          data-disabled={disabled() ? '' : undefined}
          {...rest}
          id={id()}
          ref={[props.ref, (node) => setEl(node)]}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={typeof props.style === 'function' ? props.style(state()) : props.style}
          onMouseDown={composeHandlers(props.onMouseDown, (event) => {
            if (filterCtx) {
              // In a filterable select, the input holds real focus; prevent stealing it on click.
              event.preventDefault()
            }
          })}
          onFocus={composeHandlers(props.onFocus, (event) => {
            highlightSelf(REASONS.none, event)
          })}
          onPointerDown={composeHandlers(props.onPointerDown, (event) => {
            if (filterCtx) {
              filterCtx.setKeyboardModality(false)
            }
            highlightSelf(REASONS.pointer, event)
          })}
          onPointerMove={composeHandlers(props.onPointerMove, (event) => {
            if (event.pointerType === 'touch' || !ctx.highlightItemOnHover()) {
              return
            }
            if (filterCtx) {
              filterCtx.setKeyboardModality(false)
            }
            highlightSelf(REASONS.pointer, event)
          })}
          onPointerLeave={composeHandlers(props.onPointerLeave, (event) => {
            if (
              !ctx.open() ||
              !ctx.highlightItemOnHover() ||
              event.pointerType === 'touch' ||
              ctx.highlightedId() !== id() ||
              filterCtx?.autoHighlight() === 'always'
            ) {
              return
            }
            const relatedTarget = event.relatedTarget
            if (
              relatedTarget instanceof Node &&
              untrack(ctx.items).some((item) => item.element()?.contains(relatedTarget))
            ) {
              return
            }
            ctx.setHighlightedId(undefined, REASONS.pointer, event)
          })}
          onClick={composeHandlers(props.onClick, (event) => {
            if (disabled() || ctx.readOnly()) {
              return
            }
            highlightSelf(REASONS.pointer, event)
            const details = createChangeEventDetails(
              REASONS.itemPress,
              event,
              event.currentTarget as Element,
            )
            ctx.selectValue(props.value, details)
            if (!details.isCanceled && !ctx.multiple()) {
              ctx.setOpen(
                false,
                createChangeEventDetails(REASONS.itemPress, event, event.currentTarget as Element),
              )
            }
          })}
        />
      </Show>
    </SelectItemProvider>
  )
}

export namespace SelectItem {
  export type Props<Value = unknown> = SelectItemProps<Value>
  export type State = SelectItemState
}
