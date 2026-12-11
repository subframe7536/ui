import type { JSX } from '@solidjs/web'
import { createMemo, omit, untrack } from 'solid-js'

import { createChangeEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import { containsComposed, isNode } from '../../internals/overlay/dom'
import { useLabelableContext, useLabelableId } from '../../internals/labelable-provider'
import { REASONS } from '../../internals/reasons'
import { Render } from '../../internals/render'
import { createTypeahead } from '../../internals/typeahead'
import type { BaseUIComponentProps, NativeButtonProps, Side } from '../../internals/types'
import { mergeGetterState } from '../../internals/utils'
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
  const labelable = useLabelableContext()
  // The trigger is the labelable control, so `Field.Label`'s `for` must resolve to its id.
  const controlId = useLabelableId({ id: () => props.id ?? ctx.rootId() })
  const disabled = createMemo(() => ctx.disabled() || Boolean(props.disabled))
  const isNativeButton = () => props.nativeButton ?? true

  const state: SelectTriggerState = mergeGetterState(ctx.fieldState, {
    get open() {
      return ctx.open()
    },
    get disabled() {
      return disabled()
    },
    get readOnly() {
      return ctx.readOnly()
    },
    get required() {
      return ctx.required()
    },
    get placeholder() {
      return !ctx.hasValue()
    },
    get value() {
      return ctx.value()
    },
    get popupSide() {
      return ctx.side()
    },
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

  const field = useFieldRootContext()
  const setFieldFocused = useSetFieldFocused(disabled, ctx.triggerElement)

  const rest = omit(
    props,
    'nativeButton',
    'disabled',
    'ref',
    'id',
    'onClick',
    'onKeyDown',
    'onFocus',
    'onBlur',
    'onPointerDown',
    'role',
  )

  return (
    <Render
      defaultTag="button"
      state={state}
      id={controlId()}
      type={isNativeButton() ? (props.type ?? 'button') : undefined}
      role={props.role ?? 'combobox'}
      tabindex={disabled() ? undefined : 0}
      disabled={isNativeButton() ? disabled() : undefined}
      aria-disabled={!isNativeButton() && disabled() ? 'true' : undefined}
      aria-haspopup="listbox"
      aria-expanded={ctx.open() ? 'true' : 'false'}
      aria-controls={ctx.open() ? ctx.listId() : undefined}
      aria-labelledby={props['aria-labelledby'] ?? labelable.labelId() ?? ctx.labelId()}
      aria-readonly={ctx.readOnly() ? 'true' : undefined}
      aria-required={ctx.required() ? 'true' : undefined}
      data-popup-open={ctx.open()}
      data-pressed={ctx.open()}
      data-disabled={disabled()}
      data-readonly={ctx.readOnly()}
      data-required={ctx.required()}
      data-placeholder={!ctx.hasValue()}
      {...rest}
      ref={[props.ref, ctx.setTriggerElement]}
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
            ctx.setOpenMethod('')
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
      onPointerDown={composeHandlers(props.onPointerDown, (event) => {
        if (!untrack(ctx.open)) {
          ctx.setOpenMethod(event.pointerType)
        }
      })}
      onFocus={composeHandlers(props.onFocus, () => {
        setFieldFocused(true)
      })}
      onBlur={composeHandlers(props.onBlur, (event) => {
        // Focus moving into the popup is not a blur of the field.
        const related = event.relatedTarget
        const positioner = untrack(ctx.positionerElement)
        if (positioner && isNode(related) && containsComposed(positioner, related)) {
          return
        }
        field.setTouched(true)
        setFieldFocused(false)
        if (untrack(field.validationMode) === 'onBlur') {
          void field.validation.commit(untrack(ctx.value))
        }
      })}
    />
  )
}

export namespace SelectTrigger {
  export type Props = SelectTriggerProps
  export type State = SelectTriggerState
}
