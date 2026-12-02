import type { JSX } from '@solidjs/web'
import { createMemo, omit } from 'solid-js'

import { renderBaseUIElement } from '../../internals/element'
import { createChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import { createTypeahead } from '../../internals/typeahead'
import type { BaseUIComponentProps, NativeButtonProps } from '../../internals/types'

import { useSelectContext } from '../root/SelectRootContext'

export interface SelectTriggerState extends Record<string, unknown> {
  open: boolean
  disabled: boolean
  readOnly: boolean
  required: boolean
  placeholder: boolean
}

export interface SelectTriggerProps
  extends BaseUIComponentProps<'button', SelectTriggerState>,
    NativeButtonProps {
  disabled?: boolean | undefined
}

export function SelectTrigger(props: SelectTriggerProps): JSX.Element {
  const ctx = useSelectContext()
  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const isNativeButton = createMemo(() => (props.nativeButton ?? true) && !props.as)

  const state = createMemo<SelectTriggerState>(() => ({
    open: ctx.open(),
    disabled: disabled(),
    readOnly: ctx.readOnly(),
    required: ctx.required(),
    placeholder: !ctx.hasValue(),
  }))

  const closedTypeahead = createTypeahead({
    items: ctx.items,
    getText: (item) => item.label(),
    isDisabled: (item) => item.disabled(),
    getActiveIndex: () => ctx.items().findIndex((item) => ctx.isValueSelected(item.value)),
    onMatch(item) {
      ctx.selectValue(item.value, createChangeEventDetails(REASONS.listNavigation))
    },
  })

  const userProps = omit(props, 'nativeButton')

  return renderBaseUIElement({
    defaultTag: 'button',
    userProps,
    state,
    internalRef: (el) => {
      ctx.setTriggerElement(el)
    },
    dataAttrs: {
      get 'data-popup-open'() {
        return ctx.open() ? '' : undefined
      },
      get 'data-disabled'() {
        return disabled() ? '' : undefined
      },
      get 'data-readonly'() {
        return ctx.readOnly() ? '' : undefined
      },
      get 'data-required'() {
        return ctx.required() ? '' : undefined
      },
      get 'data-placeholder'() {
        return !ctx.hasValue() ? '' : undefined
      },
    },
    internalProps: {
      get type() {
        return isNativeButton() ? (props.type ?? 'button') : undefined
      },
      role: 'combobox',
      get tabIndex() {
        return disabled() ? (isNativeButton() ? undefined : -1) : 0
      },
      get disabled() {
        return isNativeButton() ? disabled() : undefined
      },
      get 'aria-disabled'() {
        return !isNativeButton() && disabled() ? 'true' : undefined
      },
      'aria-haspopup': 'listbox',
      get 'aria-expanded'() {
        return ctx.open() ? 'true' : 'false'
      },
      get 'aria-controls'() {
        return ctx.open() ? ctx.listId() : undefined
      },
      get 'aria-labelledby'() {
        return props['aria-labelledby'] ?? ctx.labelId()
      },
      get 'aria-readonly'() {
        return ctx.readOnly() ? 'true' : undefined
      },
      get 'aria-required'() {
        return ctx.required() ? 'true' : undefined
      },
      onClick(event: MouseEvent) {
        if (disabled() || ctx.readOnly()) {
          return
        }
        ctx.setOpen(
          !ctx.open(),
          createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
        )
      },
      onKeyDown(event: KeyboardEvent) {
        if (disabled() || ctx.readOnly()) {
          return
        }
        if (
          event.key === 'ArrowDown' ||
          event.key === 'ArrowUp' ||
          event.key === 'Enter' ||
          event.key === ' '
        ) {
          event.preventDefault()
          if (!ctx.open()) {
            ctx.setOpen(
              true,
              createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
            )
          }
          return
        }
        if (!ctx.open() && !ctx.multiple()) {
          closedTypeahead.handleKeyDown(event)
        }
      },
    },
  })
}

export namespace SelectTrigger {
  export type Props = SelectTriggerProps
  export type State = SelectTriggerState
}
