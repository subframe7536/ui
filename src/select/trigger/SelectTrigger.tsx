import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { REASONS } from '../../internals/reasons'
import { createTypeahead } from '../../internals/typeahead'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeButtonProps,
  RenderElementProps,
  Side,
} from '../../internals/types'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectTriggerState extends Record<string, unknown> {
  open: boolean
  disabled: boolean
  readOnly: boolean
  required: boolean
  placeholder: boolean
  value: unknown
  popupSide: Side
  valid: boolean | null
  touched: boolean
  dirty: boolean
  filled: boolean
  focused: boolean
}

export interface SelectTriggerProps
  extends BaseUIComponentProps<'button', SelectTriggerState>, NativeButtonProps {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * A button that opens the select popup.
 * Renders a `<button>` element.
 */
export function SelectTrigger(props: SelectTriggerProps): JSX.Element {
  const ctx = useSelectContext()
  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const isNativeButton = () =>
    props.nativeButton ?? (typeof props.render !== 'string' || props.render === 'button')

  const state = (): SelectTriggerState => ({
    ...ctx.fieldState(),
    open: ctx.open(),
    disabled: disabled(),
    readOnly: ctx.readOnly(),
    required: ctx.required(),
    placeholder: !ctx.hasValue(),
    value: ctx.value(),
    popupSide: ctx.side(),
  })

  const closedTypeahead = createTypeahead({
    items: ctx.items,
    getText: (item) => item.label(),
    isDisabled: (item) => item.disabled(),
    getActiveIndex: () => ctx.items().findIndex((item) => ctx.isValueSelected(item.value)),
    onMatch(item) {
      ctx.selectValue(item.value, createChangeEventDetails(REASONS.listNavigation))
    },
  })

  const rest = omit(
    props,
    'render',
    'nativeButton',
    'disabled',
    'class',
    'style',
    'ref',
    'id',
    'onClick',
    'onKeyDown',
    'role',
  )

  const Render = (p: RenderElementProps<'button'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: SelectTriggerState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <button {...(p as ElementPropsOf<'button'>)} />
  }

  return (
    <Render
      id={props.id ?? ctx.rootId()}
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={props.role ?? 'combobox'}
      tabindex={disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      aria-haspopup="listbox"
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={ctx.open() ? ctx.listId() : undefined}
      aria-labelledby={props['aria-labelledby'] ?? ctx.labelId()}
      aria-readonly={ctx.readOnly() ? 'true' : undefined}
      aria-required={ctx.required() ? 'true' : undefined}
      data-popup-open={ctx.open() ? '' : undefined}
      data-pressed={ctx.open() ? '' : undefined}
      data-disabled={disabled() ? '' : undefined}
      data-readonly={ctx.readOnly() ? '' : undefined}
      data-required={ctx.required() ? '' : undefined}
      data-placeholder={!ctx.hasValue() ? '' : undefined}
      {...rest}
      ref={[props.ref, ctx.setTriggerElement]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onClick={composeHandlers(props.onClick, (event) => {
        if (disabled()) {
          return
        }
        ctx.setOpen(
          !ctx.open(),
          createChangeEventDetails(REASONS.triggerPress, event, event.currentTarget as Element),
        )
      })}
      onKeyDown={composeHandlers(props.onKeyDown, (event) => {
        if (disabled()) {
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
        if (!ctx.open() && !ctx.multiple() && !ctx.readOnly()) {
          closedTypeahead.handleKeyDown(event)
        }
      })}
    />
  )
}

export namespace SelectTrigger {
  export type Props = SelectTriggerProps
  export type State = SelectTriggerState
}
