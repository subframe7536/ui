import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'

import { SelectItemProvider, useSelectContext } from '../root/SelectRootContext'

export interface SelectItemState extends Record<string, unknown> {
  selected: boolean
  highlighted: boolean
  disabled: boolean
}

export interface SelectItemProps<Value = unknown>
  extends BaseUIComponentProps<'div', SelectItemState> {
  value: Value
  label?: string | undefined
  disabled?: boolean | undefined
}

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

  const state = createMemo<SelectItemState>(() => ({
    selected: selected(),
    highlighted: highlighted(),
    disabled: disabled(),
  }))

  const userProps = omit(props, 'value', 'label', 'disabled')

  return (
    <SelectItemProvider
      value={{
        selected,
        highlighted,
        disabled,
        setTextLabel,
      }}
    >
      {renderBaseUIElement({
        defaultTag: 'div',
        userProps,
        state,
        internalRef: setEl,
        dataAttrs: {
          get 'data-selected'() {
            return selected() ? '' : undefined
          },
          get 'data-highlighted'() {
            return highlighted() ? '' : undefined
          },
          get 'data-disabled'() {
            return disabled() ? '' : undefined
          },
        },
        internalProps: {
          get id() {
            return id()
          },
          role: 'option',
          get 'aria-selected'() {
            return selected() ? 'true' : 'false'
          },
          get 'aria-disabled'() {
            return disabled() ? 'true' : undefined
          },
          get tabIndex() {
            return highlighted() ? 0 : -1
          },
          onPointerMove() {
            if (disabled() || !ctx.highlightItemOnHover()) {
              return
            }
            if (ctx.highlightedId() !== id()) {
              ctx.setHighlightedId(id())
            }
          },
          onPointerLeave() {
            if (ctx.highlightItemOnHover() && ctx.highlightedId() === id()) {
              ctx.setHighlightedId(undefined)
            }
          },
          onClick(event: MouseEvent) {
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
          },
        },
      })}
    </SelectItemProvider>
  )
}

export namespace SelectItem {
  export type Props<Value = unknown> = SelectItemProps<Value>
  export type State = SelectItemState
}
