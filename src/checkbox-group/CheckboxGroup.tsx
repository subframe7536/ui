import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { isEligibleInput } from '../field/root/useFieldValidation'
import { useFieldsetRootContext } from '../fieldset/root/FieldsetRootContext'
import { createControllableValue } from '../internals/controllable-value'
import { createChangeEventDetails } from '../internals/event-details'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import { useFieldRootContext } from '../internals/field-root-context'
import type { FieldRootState } from '../internals/field-root-context'
import { useFormContext } from '../internals/form-context'
import { createFormResetListener } from '../internals/form-reset'
import { useLabelableContext, useLabelableId } from '../internals/labelable-provider'
import { REASONS } from '../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../internals/types'
import { createId } from '../internals/utils'

import { CheckboxGroupContextProvider } from './CheckboxGroupContext'
import type { CheckboxGroupContextValue } from './CheckboxGroupContext'
import { useCheckboxGroupParent } from './useCheckboxGroupParent'

const EMPTY_ARRAY: Array<string> = []

function areArraysEqual(a: ReadonlyArray<string>, b: ReadonlyArray<string>): boolean {
  if (a.length !== b.length) {
    return false
  }
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) {
      return false
    }
  }
  return true
}

export interface CheckboxGroupState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
}

export type CheckboxGroupChangeEventReason = typeof REASONS.none

export type CheckboxGroupChangeEventDetails =
  BaseUIChangeEventDetails<CheckboxGroupChangeEventReason>

export interface CheckboxGroupProps extends BaseUIComponentProps<'div', CheckboxGroupState> {
  /**
   * Names of the checkboxes in the group that should be ticked.
   * To render an uncontrolled checkbox group, use the `defaultValue` prop instead.
   */
  value?: Array<string> | undefined
  /**
   * Names of the checkboxes in the group that should be initially ticked.
   * To render a controlled checkbox group, use the `value` prop instead.
   */
  defaultValue?: Array<string> | undefined
  /**
   * Event handler called when a checkbox in the group is ticked or unticked.
   */
  onValueChange?:
    | ((value: Array<string>, eventDetails: CheckboxGroupChangeEventDetails) => void)
    | undefined
  /**
   * Names of all checkboxes in the group. Use this when creating a parent checkbox.
   */
  allValues?: Array<string> | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Provides a shared state to a series of checkboxes.
 *
 * Documentation: [Base UI Checkbox Group](https://base-ui.com/react/components/checkbox-group)
 */
export function CheckboxGroup(props: CheckboxGroupProps): JSX.Element {
  const field = useFieldRootContext(true)
  const labelable = useLabelableContext()
  const form = useFormContext()

  const fieldset = useFieldsetRootContext(true)
  const disabled = (): boolean =>
    Boolean(fieldset?.disabled() || field.disabled() || props.disabled)
  const allValues = (): Array<string> | undefined => props.allValues

  const [value, setValueState] = createControllableValue<
    Array<string>,
    CheckboxGroupChangeEventDetails
  >({
    value: () => props.value,
    defaultValue: () => props.defaultValue ?? EMPTY_ARRAY,
    onChange: (next, details) => props.onValueChange?.(next, details),
    equals: areArraysEqual,
  })

  const setValue = (v: Array<string>, eventDetails: CheckboxGroupChangeEventDetails): void => {
    setValueState(v, eventDetails)
  }

  const parent = useCheckboxGroupParent({
    allValues,
    value,
    onValueChange: setValue,
  })

  // The group is the field's control and takes its name from `aria-labelledby`.
  useLabelableId({ id: null })

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'checkbox-group')
  const [groupElement, setGroupElement] = createSignal<HTMLDivElement | null>(null)
  const controlSource = Symbol('checkbox-group-control')

  const controlRef: { current: HTMLElement | null } = {
    get current() {
      return field.validation.getInputControl()
    },
    set current(_el: HTMLElement | null) {},
  }

  const getFormValue = (): Array<string> => {
    const currentValue = untrack(value)
    const formElement = form.elementRef.current
    if (!formElement) {
      return currentValue
    }

    const successfulValues = new Set<string>()
    for (const [input, registration] of field.validation.registeredInputs) {
      if (
        registration.value !== undefined &&
        input.checked &&
        isEligibleInput(input, formElement)
      ) {
        successfulValues.add(registration.value)
      }
    }

    return currentValue.filter((inputValue) => successfulValues.has(inputValue))
  }

  createEffect(
    () => ({
      enabled: Boolean(field.name()) && !disabled(),
      id: id(),
      name: field.name(),
      value: value(),
    }),
    ({ enabled, id: currentId, name: currentName, value: currentValue }) => {
      if (!enabled) {
        field.registerFieldControl(controlSource, undefined)
        return
      }
      field.registerFieldControl(controlSource, {
        controlRef,
        id: currentId,
        name: currentName,
        getValue: getFormValue,
        value: currentValue,
      })
    },
  )

  onCleanup(() => {
    field.registerFieldControl(controlSource, undefined)
  })

  createEffect(
    () => value(),
    (currentValue) => {
      field.setFilled(currentValue.length > 0)
    },
  )

  let prevValue = untrack(value)
  createEffect(
    () => value(),
    (nextValue) => {
      if (areArraysEqual(prevValue, nextValue)) {
        return
      }
      prevValue = nextValue

      const fieldName = untrack(field.name)
      if (fieldName) {
        form.clearErrors(fieldName)
      }

      const rawInitial = untrack(field.validityData).initialValue
      const initialValue = Array.isArray(rawInitial)
        ? (rawInitial as ReadonlyArray<string>)
        : EMPTY_ARRAY
      field.setDirty(!areArraysEqual(nextValue, initialValue))
      field.validation.change(nextValue)
    },
  )

  createFormResetListener(groupElement, (event) => {
    if (untrack(() => props.value !== undefined)) {
      return
    }
    const resetValue = untrack(() => props.defaultValue ?? EMPTY_ARRAY)
    const details = createChangeEventDetails(REASONS.none, event)
    setValue(resetValue, details)
    if (details.isCanceled) {
      event.preventDefault()
    }
  })

  const state = (): CheckboxGroupState => ({
    ...field.state(),
    disabled: disabled(),
  })

  const contextValue: CheckboxGroupContextValue = {
    allValues,
    value,
    setValue,
    parent,
    disabled,
    validation: field.validation,
    registerControlId: labelable.registerControlId,
  }

  const externalAriaDescribedBy = (): string | undefined =>
    typeof props['aria-describedby'] === 'string' ? props['aria-describedby'] : undefined

  const rest = omit(
    props,
    'allValues',
    'class',
    'defaultValue',
    'disabled',
    'id',
    'onValueChange',
    'render',
    'style',
    'value',
    'ref',
    'aria-labelledby',
    'aria-describedby',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CheckboxGroupState) => JSX.Element)(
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
    <CheckboxGroupContextProvider value={contextValue}>
      <Render
        id={props.id}
        role="group"
        aria-labelledby={props['aria-labelledby'] ?? labelable.labelId()}
        aria-describedby={labelable.getAriaDescribedBy(externalAriaDescribedBy())}
        data-disabled={disabled() ? '' : undefined}
        data-valid={state().valid === true ? '' : undefined}
        data-invalid={state().valid === false ? '' : undefined}
        data-touched={state().touched ? '' : undefined}
        data-dirty={state().dirty ? '' : undefined}
        data-filled={state().filled ? '' : undefined}
        data-focused={state().focused ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => setGroupElement(el as HTMLDivElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </CheckboxGroupContextProvider>
  )
}

export namespace CheckboxGroup {
  export type State = CheckboxGroupState
  export type Props = CheckboxGroupProps
  export type ChangeEventReason = CheckboxGroupChangeEventReason
  export type ChangeEventDetails = CheckboxGroupChangeEventDetails
}
