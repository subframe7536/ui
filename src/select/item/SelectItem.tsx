import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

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

import { SelectItemProvider, useSelectContext } from '../root/SelectRootContext'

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
}

/**
 * An individual option in the select popup.
 * Renders a `<div>` element.
 */
export function SelectItem<Value = unknown>(props: SelectItemProps<Value>): JSX.Element {
  const ctx = useSelectContext()
  const id = createId(() => props.id, 'select-item')
  const [el, setEl] = createSignal<HTMLElement>()
  const [textLabel, setTextLabel] = createSignal<string>('')

  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const selected = createMemo(() => ctx.isValueSelected(props.value))
  const highlighted = createMemo(() => ctx.highlightedId() === id())

  const resolvedLabel = () => {
    if (props.label !== undefined) {
      return props.label
    }
    const text = textLabel()
    if (text) {
      return text
    }
    return el()?.textContent?.trim() ?? String(props.value)
  }

  createEffect(
    () => ({ itemId: id(), value: props.value, node: el() }),
    ({ itemId, value, node }) => {
      if (!node) {
        return
      }
      return ctx.registerItem({
        id: itemId,
        value,
        label: resolvedLabel,
        disabled,
        element: () => el(),
      })
    },
  )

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
    'class',
    'style',
    'ref',
    'id',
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
      }}
    >
      <Render
        role="option"
        aria-selected={selected() ? 'true' : 'false'}
        aria-disabled={disabled() ? 'true' : undefined}
        tabindex={highlighted() ? 0 : -1}
        data-selected={selected() ? '' : undefined}
        data-highlighted={highlighted() ? '' : undefined}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        id={id()}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
        onPointerMove={composeHandlers(props.onPointerMove, () => {
          if (!ctx.open() || disabled() || !ctx.highlightItemOnHover()) {
            return
          }
          if (ctx.highlightedId() !== id()) {
            ctx.setHighlightedId(id())
          }
        })}
        onPointerLeave={composeHandlers(props.onPointerLeave, () => {
          if (ctx.open() && ctx.highlightItemOnHover() && ctx.highlightedId() === id()) {
            ctx.setHighlightedId(undefined)
          }
        })}
        onClick={composeHandlers(props.onClick, (event) => {
          if (disabled() || ctx.readOnly()) {
            return
          }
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
    </SelectItemProvider>
  )
}

export namespace SelectItem {
  export type Props<Value = unknown> = SelectItemProps<Value>
  export type State = SelectItemState
}
