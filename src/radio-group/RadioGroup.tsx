import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { isEligibleInput } from '../field/root/useFieldValidation'
import { useFieldsetRootContext } from '../fieldset/root/FieldsetRootContext'
import { createCompositeNavigation } from '../internals/composite'
import { createControllableValue } from '../internals/controllable-value'
import { useDirection } from '../internals/direction-context'
import { createChangeEventDetails } from '../internals/event-details'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import { composeHandlers } from '../internals/events'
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

import { RadioGroupContextProvider } from './RadioGroupContext'
import type { RadioCompositeItem, RadioGroupContextValue } from './RadioGroupContext'

function assignRef<T>(ref: JSX.Ref<T> | undefined, value: T): void {
  if (typeof ref === 'function') {
    ;(ref as (el: T) => void)(value)
  }
}

export interface RadioGroupState extends FieldRootState, Record<string, unknown> {
  /**
   * Whether the user should be unable to select a different radio button in the group.
   */
  readOnly: boolean
  /**
   * Whether the user must tick a radio button within the group before submitting a form.
   */
  required: boolean
}

export type RadioGroupChangeEventReason = typeof REASONS.none

export type RadioGroupChangeEventDetails = BaseUIChangeEventDetails<RadioGroupChangeEventReason>

export interface RadioGroupProps<Value = any> extends Omit<
  BaseUIComponentProps<'div', RadioGroupState>,
  'value'
> {
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the user should be unable to select a different radio button in the group.
   * @default false
   */
  readOnly?: boolean | undefined
  /**
   * Whether the user must choose a value before submitting a form.
   * @default false
   */
  required?: boolean | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the radio inputs.
   * Useful when the radio group is rendered outside the form.
   */
  form?: string | undefined
  /**
   * The controlled value of the radio item that should be currently selected.
   * To render an uncontrolled radio group, use the `defaultValue` prop instead.
   */
  value?: Value | undefined
  /**
   * The uncontrolled value of the radio button that should be initially selected.
   * To render a controlled radio group, use the `value` prop instead.
   */
  defaultValue?: Value | undefined
  /**
   * Callback fired when the value changes.
   */
  onValueChange?: ((value: Value, eventDetails: RadioGroupChangeEventDetails) => void) | undefined
  /**
   * A ref to access the hidden input element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
}

/**
 * Provides shared state to a series of radio buttons.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Radio Group](https://base-ui.com/react/components/radio-group)
 */
export function RadioGroup<Value = any>(props: RadioGroupProps<Value>): JSX.Element {
  const field = useFieldRootContext(true)
  const labelable = useLabelableContext()
  const form = useFormContext()
  const fieldset = useFieldsetRootContext(true)
  const direction = useDirection()

  const disabled = (): boolean =>
    Boolean(field.disabled() || fieldset?.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(props.readOnly)
  const required = (): boolean => Boolean(props.required)
  const name = (): string | undefined => field.name() ?? props.name
  const formAttr = (): string | undefined => props.form

  const [checkedValue, setCheckedValueState] = createControllableValue<
    Value | undefined,
    RadioGroupChangeEventDetails
  >({
    value: () => props.value,
    defaultValue: () => props.defaultValue,
    onChange: (next, details) => props.onValueChange?.(next as Value, details),
  })

  let touchedFlag = false
  const touched = (): boolean => touchedFlag
  const setTouched = (next: boolean | ((prev: boolean) => boolean)): boolean => {
    touchedFlag = typeof next === 'function' ? next(touchedFlag) : next
    return touchedFlag
  }

  const setCheckedValue = (value: Value, eventDetails: RadioGroupChangeEventDetails): void => {
    setCheckedValueState(value, eventDetails)
  }

  useLabelableId({ id: null })

  const id = createId(() => (typeof props.id === 'string' ? props.id : undefined), 'radio-group')
  const [groupElement, setGroupElement] = createSignal<HTMLDivElement | null>(null)
  const controlSource = Symbol('radio-group-control')

  const controlRef: { current: HTMLElement | null } = {
    get current() {
      return field.validation.getInputControl()
    },
    set current(_el: HTMLElement | null) {},
  }

  let groupInputEl: HTMLInputElement | null = null
  let firstEnabledInputEl: HTMLInputElement | null = null

  const setForwardedInput = (hiddenInput: HTMLInputElement | null): void => {
    if (groupInputEl === hiddenInput) {
      return
    }
    groupInputEl = hiddenInput
    assignRef(props.inputRef, hiddenInput as HTMLInputElement)
  }

  const registerInputRef = (input: HTMLInputElement | null): void | (() => void) => {
    if (!input) {
      return
    }

    if (!input.disabled) {
      if (!firstEnabledInputEl) {
        firstEnabledInputEl = input
      }

      if (
        input.checked ||
        groupInputEl === undefined ||
        groupInputEl === null ||
        groupInputEl.disabled
      ) {
        setForwardedInput(input)
      }
    }

    return () => {
      if (firstEnabledInputEl === input) {
        firstEnabledInputEl = null
      }
      if (groupInputEl === input) {
        setForwardedInput(null)
      }
    }
  }

  const getFormValue = (): Value | null => {
    const currentValue = untrack(checkedValue)
    const formElement = form.elementRef.current
    if (!formElement) {
      return currentValue ?? null
    }

    for (const input of field.validation.registeredInputs.keys()) {
      if (input.checked && isEligibleInput(input, formElement)) {
        return currentValue ?? null
      }
    }

    return null
  }

  createEffect(
    () => ({
      enabled: !disabled(),
      id: id(),
      name: props.name,
      value: checkedValue(),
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
        value: currentValue ?? null,
      })
      return () => {
        field.registerFieldControl(controlSource, undefined)
      }
    },
  )

  createEffect(
    () => checkedValue(),
    (currentValue) => {
      field.setFilled(currentValue !== undefined && currentValue !== null)
    },
  )

  let prevValue = untrack(checkedValue)
  createEffect(
    () => checkedValue(),
    (nextValue) => {
      if (Object.is(prevValue, nextValue)) {
        return
      }
      prevValue = nextValue

      form.clearErrors(untrack(name))
      field.setDirty(!Object.is(nextValue, untrack(field.validityData).initialValue))
      field.validation.change(nextValue)

      if (
        (nextValue === undefined || nextValue === null) &&
        firstEnabledInputEl &&
        !firstEnabledInputEl.disabled
      ) {
        setForwardedInput(firstEnabledInputEl)
      }
    },
  )

  createFormResetListener(groupElement, (event) => {
    if (untrack(() => props.value !== undefined)) {
      return
    }
    const resetValue = untrack(() => props.defaultValue)
    const details = createChangeEventDetails(REASONS.none, event)
    setCheckedValueState(resetValue, details)
    if (details.isCanceled) {
      event.preventDefault()
    }
  })

  const composite = createCompositeNavigation<RadioCompositeItem>({
    orientation: () => 'both',
    direction,
    loop: () => true,
    manageFocus: () => true,
  })

  createEffect(
    () => {
      const items = composite.items()
      return items.findIndex((item) => item.checked() && !item.disabled?.())
    },
    (checkedIndex) => {
      if (checkedIndex >= 0) {
        composite.setActiveIndex(checkedIndex)
      }
    },
  )

  const setActiveItem = (item: RadioCompositeItem): void => {
    const idx = untrack(composite.items).indexOf(item)
    if (idx >= 0) {
      composite.setActiveIndex(idx)
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || untrack(disabled)) {
      return
    }
    if (event.key === 'Home' || event.key === 'End') {
      return
    }
    if (event.key.startsWith('Arrow')) {
      setTouched(true)
      composite.handleKeyDown(event)
    }
  }

  const handleBlur = (
    event: FocusEvent & { currentTarget: HTMLDivElement; target: Element },
  ): void => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setTouched(false)
      field.setTouched(true)
      field.setFocused(false)

      if (untrack(field.validationMode) === 'onBlur') {
        void field.validation.commit(untrack(checkedValue))
      }
    }
  }

  const state = (): RadioGroupState => ({
    ...field.state(),
    disabled: disabled(),
    readOnly: readOnly(),
    required: required(),
  })

  const contextValue: RadioGroupContextValue<Value> = {
    disabled,
    readOnly,
    required,
    form: formAttr,
    name,
    checkedValue,
    setCheckedValue,
    touched,
    setTouched,
    validation: field.validation,
    registerInputRef,
    registerItem: composite.registerItem,
    getItemTabIndex: composite.getItemTabIndex,
    setActiveItem,
    registerControlId: labelable.registerControlId,
  }

  const externalAriaDescribedBy = (): string | undefined =>
    typeof props['aria-describedby'] === 'string' ? props['aria-describedby'] : undefined

  const validationProps = (): Record<string, unknown> =>
    field.validation.getValidationProps(disabled(), {
      'aria-invalid': props['aria-invalid'],
      'aria-describedby': labelable.getAriaDescribedBy(externalAriaDescribedBy()),
    })

  const ariaInvalid = (): ElementPropsOf<'div'>['aria-invalid'] => {
    const fromValidation = validationProps()['aria-invalid']
    if (fromValidation !== undefined) {
      return (
        fromValidation === true ? 'true' : fromValidation
      ) as ElementPropsOf<'div'>['aria-invalid']
    }
    if (props['aria-invalid'] !== undefined) {
      return props['aria-invalid']
    }
    return state().valid === false && !disabled() ? 'true' : undefined
  }

  const ariaDescribedBy = (): string | undefined => {
    const fromValidation = validationProps()['aria-describedby']
    if (typeof fromValidation === 'string' && fromValidation) {
      return fromValidation
    }
    return labelable.getAriaDescribedBy(externalAriaDescribedBy())
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'id',
    'disabled',
    'readOnly',
    'required',
    'name',
    'form',
    'value',
    'defaultValue',
    'onValueChange',
    'inputRef',
    'aria-labelledby',
    'aria-describedby',
    'aria-invalid',
    'onBlur',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: RadioGroupState) => JSX.Element)(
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
    <RadioGroupContextProvider value={contextValue}>
      <Render
        id={props.id}
        role="radiogroup"
        aria-required={required() ? 'true' : undefined}
        aria-disabled={disabled() ? 'true' : undefined}
        aria-readonly={readOnly() ? 'true' : undefined}
        aria-labelledby={props['aria-labelledby'] ?? labelable.labelId() ?? fieldset?.legendId()}
        aria-describedby={ariaDescribedBy()}
        aria-invalid={ariaInvalid()}
        data-disabled={disabled() ? '' : undefined}
        data-readonly={readOnly() ? '' : undefined}
        data-required={required() ? '' : undefined}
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
        onKeyDown={
          composeHandlers(props.onKeyDown, handleKeyDown) as ElementPropsOf<'div'>['onKeyDown']
        }
        onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'div'>['onBlur']}
      />
    </RadioGroupContextProvider>
  )
}

export namespace RadioGroup {
  export type State = RadioGroupState
  export type Props<TValue = any> = RadioGroupProps<TValue>
  export type ChangeEventReason = RadioGroupChangeEventReason
  export type ChangeEventDetails = RadioGroupChangeEventDetails
}
