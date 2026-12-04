import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails } from '../internals/event-details'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import { composeHandlers } from '../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../internals/field-root-context'
import type { FieldRootState } from '../internals/field-root-context'
import { useFormContext } from '../internals/form-context'
import { createFormResetListener } from '../internals/form-reset'
import { useLabelableContext, useLabelableId } from '../internals/labelable-provider'
import { REASONS } from '../internals/reasons'
import { createTimeout } from '../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  BaseUIEvent,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../internals/types'

function serializeValue(value: unknown): string | undefined {
  return value === undefined || value === null ? undefined : String(value)
}

function toOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

export interface InputState extends FieldRootState, Record<string, unknown> {}

export type InputChangeEventReason = typeof REASONS.none

export type InputChangeEventDetails = BaseUIChangeEventDetails<InputChangeEventReason>

export interface InputProps extends Omit<
  BaseUIComponentProps<'input', InputState>,
  'onInput' | 'onChange' | 'onFocus' | 'onBlur'
> {
  /**
   * Callback fired when the `value` changes. Use when controlled.
   */
  onValueChange?: ((value: string, eventDetails: Input.ChangeEventDetails) => void) | undefined
  /**
   * The default value of the input. Use when uncontrolled.
   */
  defaultValue?: ElementPropsOf<'input'>['value'] | undefined
  /**
   * The value of the input. Use when controlled.
   */
  value?: ElementPropsOf<'input'>['value'] | undefined
  onInput?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<InputEvent>> | undefined
  onChange?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<Event>> | undefined
  onFocus?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>> | undefined
  onBlur?: JSX.EventHandlerUnion<HTMLInputElement, BaseUIEvent<FocusEvent>> | undefined
}

/**
 * A native input element that automatically works with [Field](https://base-ui.com/react/components/field).
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Input](https://base-ui.com/react/components/input)
 */
export function Input(props: InputProps): JSX.Element {
  const field = useFieldRootContext(true)
  const form = useFormContext()
  const labelable = useLabelableContext()

  const disabled = (): boolean => Boolean(field.disabled() || props.disabled)
  const propName = (): string | undefined => toOptionalString(props.name)
  const name = (): string | undefined => field.name() ?? propName()
  const id = useLabelableId({ id: () => toOptionalString(props.id) })

  const isControlled = (): boolean => props.value !== undefined
  const serializedValue = (): string | undefined => serializeValue(props.value)

  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const inputRefObj: { current: HTMLInputElement | null } = { current: null }
  const controlSource = Symbol('input-control')
  const enterValidationTimeout = createTimeout()

  let uncontrolledValue = serializeValue(untrack(() => props.defaultValue)) ?? ''
  let lastEmittedValue = untrack(serializedValue) ?? uncontrolledValue

  const setFocused = useSetFieldFocused(disabled, inputElement)

  const state = (): InputState => ({
    ...field.state(),
    disabled: disabled(),
  })

  createEffect(
    () => ({
      enabled: !disabled(),
      id: id(),
      name: propName(),
      value: serializedValue(),
    }),
    ({ enabled, id: currentId, name: currentPropName, value: currentValue }) => {
      if (!enabled) {
        field.registerFieldControl(controlSource, undefined)
        return
      }

      field.registerFieldControl(controlSource, {
        controlRef: inputRefObj,
        id: currentId,
        name: currentPropName,
        getValue: () => inputRefObj.current?.value,
        value: currentValue,
      })
    },
  )

  onCleanup(() => {
    field.registerFieldControl(controlSource, undefined)
    if (inputRefObj.current && field.validation.inputRef.current === inputRefObj.current) {
      field.validation.inputRef.current = null
    }
    inputRefObj.current = null
  })

  createEffect(
    () => [serializedValue(), inputElement()] as const,
    ([controlledVal, el]) => {
      if (controlledVal !== undefined && el && el.value !== controlledVal) {
        el.value = controlledVal
      }
    },
  )

  createEffect(
    () => [serializedValue(), props.defaultValue, inputElement()] as const,
    ([controlledVal, , el]) => {
      const currentValue = controlledVal ?? el?.value
      if (currentValue !== undefined) {
        field.setFilled(currentValue !== '')
      }
    },
  )

  let previousSerializedValue = untrack(serializedValue)
  createEffect(
    () => serializedValue(),
    (nextValue) => {
      if (nextValue === undefined) {
        previousSerializedValue = undefined
        return
      }

      lastEmittedValue = nextValue

      if (nextValue === previousSerializedValue) {
        return
      }

      previousSerializedValue = nextValue
      form.clearErrors(untrack(name))
      field.setDirty(nextValue !== (untrack(field.validityData).initialValue ?? ''))
      field.validation.change(nextValue)
    },
  )

  createFormResetListener(inputElement, (event) => {
    if (untrack(isControlled)) {
      return
    }

    const el = untrack(inputElement)
    const resetValue = serializeValue(untrack(() => props.defaultValue)) ?? el?.defaultValue ?? ''
    const details = createChangeEventDetails(REASONS.none, event)
    props.onValueChange?.(resetValue, details)

    if (details.isCanceled) {
      event.preventDefault()
      return
    }

    uncontrolledValue = resetValue
    lastEmittedValue = resetValue
    field.setDirty(resetValue !== (untrack(field.validityData).initialValue ?? ''))
    field.setFilled(resetValue !== '')
    form.clearErrors(untrack(name))
  })

  const assignRef = (el: HTMLInputElement): void => {
    inputRefObj.current = el
    field.validation.inputRef.current = el
    setInputElement(el)

    if (untrack(isControlled)) {
      const controlledVal = untrack(serializedValue) ?? ''
      el.value = controlledVal
      lastEmittedValue = controlledVal
    } else {
      const defaultVal = serializeValue(untrack(() => props.defaultValue))
      if (defaultVal !== undefined) {
        if ('defaultValue' in el) {
          el.defaultValue = defaultVal
        }
        el.value = defaultVal
        uncontrolledValue = defaultVal
        lastEmittedValue = defaultVal
      }
    }
  }

  const handleValueEvent = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    const inputValue = event.currentTarget.value
    const details = createChangeEventDetails(REASONS.none, event)
    props.onValueChange?.(inputValue, details)

    if (untrack(isControlled)) {
      const controlledVal = untrack(serializedValue) ?? ''
      if (details.isCanceled || event.currentTarget.value !== controlledVal) {
        event.currentTarget.value = controlledVal
      }
      lastEmittedValue = controlledVal
      return
    }

    if (details.isCanceled) {
      event.currentTarget.value = uncontrolledValue
      return
    }

    uncontrolledValue = inputValue
    lastEmittedValue = inputValue

    field.setDirty(inputValue !== (untrack(field.validityData).initialValue ?? ''))
    field.setFilled(inputValue !== '')

    if (!event.defaultPrevented) {
      form.clearErrors(untrack(name))
      field.validation.change(inputValue)
    }
  }

  const handleInput = (
    event: InputEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    handleValueEvent(event)
  }

  const handleChange = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.currentTarget.value !== lastEmittedValue) {
      handleValueEvent(event)
    }
  }

  const handleFocus = (): void => {
    setFocused(true)
  }

  const handleBlur = (
    event: FocusEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    field.setTouched(true)
    setFocused(false)

    if (untrack(field.validationMode) === 'onBlur') {
      const inputValue = event.currentTarget.value
      void field.validation.commit(inputValue)

      if (untrack(isControlled)) {
        queueMicrotask(() => {
          const nextValue = field.validation.inputRef.current?.value
          if (
            nextValue !== undefined &&
            nextValue !== inputValue &&
            nextValue !== (untrack(field.validityData).initialValue ?? '')
          ) {
            void field.validation.commit(nextValue)
          }
        })
      }
    }
  }

  const handleKeyDown = (
    event: KeyboardEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.currentTarget.tagName === 'INPUT' && event.key === 'Enter') {
      field.setTouched(true)
      const inputValue = event.currentTarget.value
      const formEl = event.currentTarget.form
      if (formEl && formEl === form.elementRef.current && !event.defaultPrevented) {
        const input = event.currentTarget
        const submitCount = form.submitCountRef.current

        enterValidationTimeout.start(0, () => {
          if (form.submitCountRef.current === submitCount) {
            void field.validation.commit(input.value)
          }
        })
      } else {
        void field.validation.commit(inputValue)
      }
    }
  }

  const externalAriaDescribedBy = (): string | undefined =>
    toOptionalString(props['aria-describedby'])

  const validationProps = (): Record<string, unknown> =>
    field.validation.getValidationProps(disabled(), {
      'aria-invalid': props['aria-invalid'],
      'aria-describedby': labelable.getAriaDescribedBy(externalAriaDescribedBy()),
    })

  const ariaInvalid = (): ElementPropsOf<'input'>['aria-invalid'] => {
    const fromValidation = validationProps()['aria-invalid']
    if (fromValidation !== undefined) {
      return (
        fromValidation === true ? 'true' : fromValidation
      ) as ElementPropsOf<'input'>['aria-invalid']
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
    'name',
    'disabled',
    'value',
    'defaultValue',
    'onValueChange',
    'aria-invalid',
    'aria-describedby',
    'aria-labelledby',
    'onInput',
    'onChange',
    'onFocus',
    'onBlur',
    'onKeyDown',
  )

  const Render = (p: RenderElementProps<'input'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: InputState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <input {...(p as ElementPropsOf<'input'>)} />
  }

  return (
    <Render
      id={id()}
      name={name()}
      disabled={disabled()}
      aria-labelledby={props['aria-labelledby'] ?? labelable.labelId()}
      aria-invalid={ariaInvalid()}
      aria-describedby={ariaDescribedBy()}
      data-disabled={disabled() ? '' : undefined}
      data-valid={state().valid === true ? '' : undefined}
      data-invalid={state().valid === false ? '' : undefined}
      data-dirty={state().dirty ? '' : undefined}
      data-touched={state().touched ? '' : undefined}
      data-filled={state().filled ? '' : undefined}
      data-focused={state().focused ? '' : undefined}
      {...rest}
      ref={[props.ref, assignRef]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onInput={composeHandlers(props.onInput, handleInput) as ElementPropsOf<'input'>['onInput']}
      onChange={
        composeHandlers(props.onChange, handleChange) as ElementPropsOf<'input'>['onChange']
      }
      onFocus={composeHandlers(props.onFocus, handleFocus) as ElementPropsOf<'input'>['onFocus']}
      onBlur={composeHandlers(props.onBlur, handleBlur) as ElementPropsOf<'input'>['onBlur']}
      onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
    />
  )
}

export namespace Input {
  export type Props = InputProps
  export type State = InputState
  export type ChangeEventReason = InputChangeEventReason
  export type ChangeEventDetails = InputChangeEventDetails
}
