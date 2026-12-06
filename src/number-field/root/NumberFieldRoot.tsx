import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import type {
  BaseUIChangeEventDetails,
  BaseUIGenericEventDetails,
} from '../../internals/event-details'
import { attachEventListener } from '../../internals/event-listener'
import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import { createFormResetListener } from '../../internals/form-reset'
import { useLabelableId } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { NUMBER_FIELD_REASONS } from '../utils/constants'
import { formatNumber } from '../utils/formatNumber'
import {
  BASE_NON_NUMERIC_SYMBOLS,
  MINUS_SIGNS_WITH_ASCII,
  PERCENTAGES,
  PERMILLE,
  PLUS_SIGNS_WITH_ASCII,
  SPACE_SEPARATOR_RE,
  getAllFormatParts,
  getLocaleDigits,
  getNumberLocaleDetails,
} from '../utils/parse'
import type {
  ChangeEventCustomProperties,
  EventWithOptionalKeyState,
  IncrementValueParameters,
} from '../utils/types'
import { toValidatedNumber } from '../utils/validate'

import { NumberFieldRootContextProvider } from './NumberFieldRootContext'
import type { InputMode, NumberFieldRootContextValue } from './NumberFieldRootContext'

const VISUALLY_HIDDEN_INPUT_STYLE: JSX.CSSProperties = {
  position: 'fixed',
  top: '-1px',
  left: 0,
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
  overflow: 'hidden',
  'clip-path': 'inset(50%)',
  'white-space': 'nowrap',
  'pointer-events': 'none',
}

function isIOSPlatform(): boolean {
  if (isServer || typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent ?? ''
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return true
  }
  const navPlatform = navigator.platform ?? ''
  return (
    navPlatform === 'MacIntel' &&
    typeof navigator.maxTouchPoints === 'number' &&
    navigator.maxTouchPoints > 1
  )
}

function getActiveElement(doc: Document): Element | null {
  let active = doc.activeElement
  while (active && 'shadowRoot' in active && active.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement
  }
  return active
}

export interface NumberFieldRootState extends FieldRootState, Record<string, unknown> {
  /**
   * The raw numeric value of the field.
   */
  value: number | null
  /**
   * The formatted string value presented in the input element.
   */
  inputValue: string
  /**
   * Whether the user must enter a value before submitting a form.
   */
  required: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * Whether the user should be unable to change the field value.
   */
  readOnly: boolean
  /**
   * Whether the user is currently scrubbing the field.
   */
  scrubbing: boolean
}

export type NumberFieldRootChangeEventReason =
  | typeof NUMBER_FIELD_REASONS.inputChange
  | typeof NUMBER_FIELD_REASONS.inputClear
  | typeof NUMBER_FIELD_REASONS.inputBlur
  | typeof NUMBER_FIELD_REASONS.inputPaste
  | typeof NUMBER_FIELD_REASONS.keyboard
  | typeof NUMBER_FIELD_REASONS.incrementPress
  | typeof NUMBER_FIELD_REASONS.decrementPress
  | typeof NUMBER_FIELD_REASONS.wheel
  | typeof NUMBER_FIELD_REASONS.scrub
  | typeof NUMBER_FIELD_REASONS.none

export type NumberFieldRootChangeEventDetails = BaseUIChangeEventDetails<
  NumberFieldRootChangeEventReason,
  ChangeEventCustomProperties
>

// `none` is kept for consistency with other components even though the number field never
// commits with it.
export type NumberFieldRootCommitEventReason =
  | typeof NUMBER_FIELD_REASONS.inputBlur
  | typeof NUMBER_FIELD_REASONS.inputClear
  | typeof NUMBER_FIELD_REASONS.keyboard
  | typeof NUMBER_FIELD_REASONS.incrementPress
  | typeof NUMBER_FIELD_REASONS.decrementPress
  | typeof NUMBER_FIELD_REASONS.wheel
  | typeof NUMBER_FIELD_REASONS.scrub
  | typeof NUMBER_FIELD_REASONS.none

export type NumberFieldRootCommitEventDetails =
  BaseUIGenericEventDetails<NumberFieldRootCommitEventReason>

export interface NumberFieldRootProps extends Omit<
  BaseUIComponentProps<'div', NumberFieldRootState>,
  'onChange'
> {
  /**
   * The id of the input element.
   */
  id?: string | undefined
  /**
   * The minimum value of the input element.
   */
  min?: number | undefined
  /**
   * The maximum value of the input element.
   */
  max?: number | undefined
  /**
   * When true, direct text entry may be outside the `min`/`max` range without clamping,
   * so native range underflow/overflow validation can occur.
   * Step-based interactions (keyboard arrows, buttons, wheel, scrub) still clamp.
   * @default false
   */
  allowOutOfRange?: boolean | undefined
  /**
   * The small step value of the input element when incrementing while the alt key is held.
   * Snaps to multiples of this value when `snapOnStep` is enabled.
   * @default 0.1
   */
  smallStep?: number | undefined
  /**
   * Amount to increment and decrement with the buttons and arrow keys, or to scrub with pointer movement in the scrub area.
   * To always enable step validation on form submission, specify the `min` prop explicitly in conjunction with this prop.
   * Specify `step="any"` to always disable step validation; interactive stepping then uses a base amount of `1`, while the alt and shift keys still step by `smallStep` and `largeStep`.
   * @default 1
   */
  step?: number | 'any' | undefined
  /**
   * The large step value of the input element when incrementing while the shift key is held.
   * Snaps to multiples of this value when `snapOnStep` is enabled.
   * @default 10
   */
  largeStep?: number | undefined
  /**
   * Whether the user must enter a value before submitting a form.
   * @default false
   */
  required?: boolean | undefined
  /**
   * Whether the component should ignore user interaction.
   * @default false
   */
  disabled?: boolean | undefined
  /**
   * Whether the user should be unable to change the field value.
   * @default false
   */
  readOnly?: boolean | undefined
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string | undefined
  /**
   * Identifies the form that owns the hidden input.
   * Useful when the number field is rendered outside the form.
   */
  form?: string | undefined
  /**
   * The raw numeric value of the field.
   */
  value?: number | null | undefined
  /**
   * The uncontrolled value of the field when it's initially rendered.
   *
   * To render a controlled number field, use the `value` prop instead.
   */
  defaultValue?: number | undefined
  /**
   * Whether to allow the user to scrub the input value with the mouse wheel while focused and
   * hovering over the input.
   * @default false
   */
  allowWheelScrub?: boolean | undefined
  /**
   * Whether the value should snap to the nearest step when incrementing or decrementing.
   * @default false
   */
  snapOnStep?: boolean | undefined
  /**
   * Options to format the input value.
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * Callback fired when the number value changes.
   *
   * The `eventDetails.reason` indicates what triggered the change:
   * - `'input-change'` for parseable typing or programmatic text updates
   * - `'input-clear'` when the field becomes empty
   * - `'input-blur'` when formatting (and clamping, if enabled) occurs on blur
   * - `'input-paste'` for paste interactions
   * - `'keyboard'` for arrow-key/Home/End stepping (typing digits uses `'input-change'`/`'input-clear'`)
   * - `'increment-press'` / `'decrement-press'` for button presses on the increment and decrement controls
   * - `'wheel'` for wheel-based scrubbing
   * - `'scrub'` for scrub area drags
   */
  onValueChange?:
    | ((value: number | null, eventDetails: NumberFieldRoot.ChangeEventDetails) => void)
    | undefined
  /**
   * Callback function that is fired when the value is committed.
   * It runs later than `onValueChange`, when:
   * - The input is blurred after typing a value.
   * - The pointer is released after scrubbing or pressing the increment/decrement buttons.
   *
   * It runs simultaneously with `onValueChange` when interacting with the keyboard or the
   * mouse wheel.
   *
   * **Warning**: This is a generic event not a change event.
   */
  onValueCommitted?:
    | ((value: number | null, eventDetails: NumberFieldRoot.CommitEventDetails) => void)
    | undefined
  /**
   * The locale of the input element.
   * Defaults to the user's runtime locale.
   */
  locale?: Intl.LocalesArgument | undefined
  /**
   * A ref to access the hidden input element.
   */
  inputRef?: JSX.Ref<HTMLInputElement> | undefined
}

/**
 * Groups all parts of the number field and manages its state.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldRoot(props: NumberFieldRootProps): JSX.Element {
  const field = useFieldRootContext(true)
  const formContext = useFormContext()

  const disabled = (): boolean => Boolean(field.disabled() || props.disabled)
  const readOnly = (): boolean => Boolean(props.readOnly)
  const required = (): boolean => Boolean(props.required)
  const nameProp = (): string | undefined => props.name
  const name = (): string | undefined => field.name() ?? props.name
  const form = (): string | undefined => props.form
  const min = (): number | undefined => props.min
  const max = (): number | undefined => props.max
  const smallStep = (): number => props.smallStep ?? 0.1
  const stepProp = (): number | 'any' => props.step ?? 1
  const step = (): number => (stepProp() === 'any' ? 1 : (stepProp() as number))
  const largeStep = (): number => props.largeStep ?? 10
  const allowWheelScrub = (): boolean => Boolean(props.allowWheelScrub)
  const snapOnStep = (): boolean => Boolean(props.snapOnStep)
  const allowOutOfRange = (): boolean => Boolean(props.allowOutOfRange)
  const locale = (): Intl.LocalesArgument | undefined => props.locale
  const format = (): Intl.NumberFormatOptions | undefined => props.format

  const minWithDefault = (): number => min() ?? Number.MIN_SAFE_INTEGER
  const maxWithDefault = (): number => max() ?? Number.MAX_SAFE_INTEGER
  const minWithZeroDefault = (): number => min() ?? 0

  const id = useLabelableId({ id: () => props.id })

  const [isScrubbing, setIsScrubbing] = createSignal(false)
  const [uncontrolledValue, setUncontrolledValue] = createSignal<number | null>(
    untrack(() => props.defaultValue ?? null),
  )

  const isControlled = (): boolean => props.value !== undefined
  const value = (): number | null => (isControlled() ? (props.value ?? null) : uncontrolledValue())

  const inputRef: { current: HTMLInputElement | null } = { current: null }
  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const [hiddenInputElement, setHiddenInputElement] = createSignal<HTMLInputElement | null>(null)
  const hiddenInputRefObj: { current: HTMLInputElement | null } = { current: null }

  const valueRef: { current: number | null } = { current: untrack(value) }
  const formatOptionsRef: { current: Intl.NumberFormatOptions | undefined } = {
    current: untrack(format),
  }
  const hasPendingCommitRef = { current: false }
  const allowInputSyncRef = { current: true }
  const lastChangedValueRef: { current: number | null } = { current: null }

  createEffect(
    () => value(),
    (currentValue) => {
      valueRef.current = currentValue
      field.setFilled(currentValue !== null)
    },
  )

  createEffect(
    () => format(),
    (currentFormat) => {
      formatOptionsRef.current = currentFormat
    },
  )

  const [inputValue, setInputValue] = createSignal<string>(
    untrack(() => formatNumber(value(), locale(), format())),
  )

  const inputMode = (): InputMode => {
    if (!isIOSPlatform()) {
      return 'numeric'
    }
    // iOS numeric software keyboard doesn't have a minus key, so use 'text' when negatives are allowed,
    // and 'decimal' when only non-negative numbers are allowed.
    return minWithDefault() >= 0 ? 'decimal' : 'text'
  }

  const onValueCommitted = (
    nextValue: number | null,
    eventDetails: NumberFieldRoot.CommitEventDetails,
  ): void => {
    hasPendingCommitRef.current = false
    props.onValueCommitted?.(nextValue, eventDetails)
  }

  const allowedNonNumericKeysMemo = createMemo<Set<string>>(() => {
    const currentLocale = locale()
    const currentFormat = format()
    const formatStyle = currentFormat?.style
    const parts = getAllFormatParts(currentLocale, currentFormat)

    const keys = new Set<string>(BASE_NON_NUMERIC_SYMBOLS)
    const addAll = (chars: ReadonlyArray<string>) => {
      for (const char of chars) {
        keys.add(char)
      }
    }

    const decimal =
      parts.find((part) => part.type === 'decimal')?.value ??
      getNumberLocaleDetails(currentLocale, currentFormat).decimal
    keys.add(decimal)

    for (const part of parts) {
      if (
        part.type === 'integer' ||
        part.type === 'fraction' ||
        part.type === 'exponentInteger' ||
        part.type === 'compact'
      ) {
        continue
      }
      addAll(Array.from(part.value))
      if (SPACE_SEPARATOR_RE.test(part.value)) {
        keys.add(' ')
      }
    }

    addAll(getLocaleDigits(currentLocale, currentFormat))

    const allowPercentSymbols =
      formatStyle === 'percent' || (formatStyle === 'unit' && currentFormat?.unit === 'percent')
    const allowPermilleSymbols =
      formatStyle === 'percent' || (formatStyle === 'unit' && currentFormat?.unit === 'permille')

    if (allowPercentSymbols) {
      addAll(PERCENTAGES)
    }
    if (allowPermilleSymbols) {
      addAll(PERMILLE)
    }

    addAll(PLUS_SIGNS_WITH_ASCII)
    if (minWithDefault() < 0 || allowOutOfRange()) {
      addAll(MINUS_SIGNS_WITH_ASCII)
      if (currentFormat?.currencySign === 'accounting') {
        addAll(['(', ')'])
      }
    }

    return keys
  })

  const getAllowedNonNumericKeys = (): Set<string> => untrack(allowedNonNumericKeysMemo)

  const getStepAmount = (event?: EventWithOptionalKeyState): number => {
    if (event?.altKey) {
      return untrack(smallStep)
    }
    if (event?.shiftKey) {
      return untrack(largeStep)
    }
    return untrack(step)
  }

  const setValue = (
    unvalidatedValue: number | null,
    details: NumberFieldRoot.ChangeEventDetails,
  ): boolean => {
    const eventWithOptionalKeyState = details.event as EventWithOptionalKeyState
    const dir = details.direction

    const isInputReason =
      details.reason.startsWith('input-') || details.reason === NUMBER_FIELD_REASONS.none

    const shouldClampValue = !untrack(allowOutOfRange) || !isInputReason

    const validatedValue = toValidatedNumber(
      unvalidatedValue,
      dir ? getStepAmount(eventWithOptionalKeyState) * dir : undefined,
      untrack(minWithDefault),
      untrack(maxWithDefault),
      untrack(minWithZeroDefault),
      formatOptionsRef.current,
      untrack(snapOnStep),
      eventWithOptionalKeyState?.altKey ?? false,
      shouldClampValue,
    )

    const currentValue = untrack(value)
    const shouldFireChange =
      validatedValue !== currentValue ||
      (isInputReason && (unvalidatedValue !== currentValue || allowInputSyncRef.current === false))

    if (shouldFireChange) {
      props.onValueChange?.(validatedValue, details)

      if (details.isCanceled) {
        return false
      }

      if (!untrack(isControlled)) {
        setUncontrolledValue(validatedValue)
        valueRef.current = validatedValue
      }
      field.setDirty(validatedValue !== untrack(field.validityData).initialValue)
      hasPendingCommitRef.current = true
    }

    lastChangedValueRef.current = validatedValue

    if (allowInputSyncRef.current) {
      const nextValue = untrack(isControlled) ? untrack(value) : validatedValue
      setInputValue(formatNumber(nextValue, untrack(locale), untrack(format)))
    }

    return shouldFireChange
  }

  const incrementValue = (
    amount: number,
    { direction, currentValue, event, reason }: IncrementValueParameters,
  ): boolean => {
    const prevValue =
      currentValue === undefined || currentValue === null ? valueRef.current : currentValue

    if (typeof prevValue !== 'number') {
      return setValue(0, createChangeEventDetails(reason, event as never))
    }

    return setValue(
      prevValue + amount * direction,
      createChangeEventDetails(reason, event as never, undefined, {
        direction,
      }),
    )
  }

  // Sync visible formatted input value when external value/locale/format changes.
  createEffect(
    () => [value(), locale(), format()] as const,
    ([currentValue, currentLocale, currentFormat]) => {
      if (!allowInputSyncRef.current) {
        return
      }
      const nextInputValue = formatNumber(currentValue, currentLocale, currentFormat)
      if (nextInputValue !== untrack(inputValue)) {
        setInputValue(nextInputValue)
      }
    },
  )

  // Native <form> reset handling for uncontrolled number fields.
  createFormResetListener(hiddenInputElement, (event) => {
    if (untrack(isControlled)) {
      const expectedText = untrack(inputValue)
      const expectedHidden = untrack(value) === null ? '' : String(untrack(value))
      if (inputRef.current) {
        inputRef.current.value = expectedText
      }
      if (hiddenInputRefObj.current) {
        hiddenInputRefObj.current.value = expectedHidden
      }
      queueMicrotask(() => {
        if (inputRef.current) {
          inputRef.current.value = untrack(inputValue)
        }
        if (hiddenInputRefObj.current) {
          const v = untrack(value)
          hiddenInputRefObj.current.value = v === null ? '' : String(v)
        }
      })
      return
    }
    const resetValue = untrack(() => props.defaultValue ?? null)
    const details = createChangeEventDetails(NUMBER_FIELD_REASONS.none, event)
    props.onValueChange?.(resetValue, details)

    if (details.isCanceled) {
      event.preventDefault()
      return
    }

    allowInputSyncRef.current = true
    setUncontrolledValue(resetValue)
    valueRef.current = resetValue
    lastChangedValueRef.current = resetValue
    setInputValue(formatNumber(resetValue, untrack(locale), untrack(format)))
    field.setDirty(resetValue !== untrack(field.validityData).initialValue)
    field.setFilled(resetValue !== null)
    formContext.clearErrors(untrack(name))
  })

  const focusInput = (): void => {
    const input = inputRef.current
    if (!input) {
      return
    }
    const length = input.value.length
    try {
      input.setSelectionRange(length, length)
    } catch {
      // Ignore if input type does not support selection range.
    }
    input.focus()
  }

  // Non-passive wheel listener to scrub the value when focused and `allowWheelScrub` is true.
  createEffect(
    () => [inputElement(), disabled(), readOnly(), allowWheelScrub()] as const,
    ([el, isDisabled, isReadOnly, wheelEnabled]) => {
      if (!el || isDisabled || isReadOnly || !wheelEnabled) {
        return
      }

      const handleWheel = (event: WheelEvent) => {
        const doc = el.ownerDocument ?? document
        if (event.ctrlKey || getActiveElement(doc) !== el) {
          return
        }

        const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        const delta = event.shiftKey && isHorizontal ? event.deltaX : event.deltaY

        if (delta === 0 || (!event.shiftKey && isHorizontal)) {
          return
        }

        event.preventDefault()
        allowInputSyncRef.current = true

        const amount = getStepAmount(event)
        const changed = incrementValue(amount, {
          direction: delta > 0 ? -1 : 1,
          event,
          reason: NUMBER_FIELD_REASONS.wheel,
        })
        if (changed) {
          onValueCommitted(
            lastChangedValueRef.current,
            createGenericEventDetails(NUMBER_FIELD_REASONS.wheel, event as never),
          )
        }
      }

      return attachEventListener(el, 'wheel', handleWheel, { passive: false })
    },
  )

  const assignHiddenInputRef = (el: HTMLInputElement): void => {
    hiddenInputRefObj.current = el
    field.validation.inputRef.current = el
    setHiddenInputElement(el)
  }

  onCleanup(() => {
    if (
      hiddenInputRefObj.current &&
      field.validation.inputRef.current === hiddenInputRefObj.current
    ) {
      field.validation.inputRef.current = null
    }
    hiddenInputRefObj.current = null
  })

  const state = (): NumberFieldRootState => ({
    ...field.state(),
    disabled: disabled(),
    readOnly: readOnly(),
    required: required(),
    value: value(),
    inputValue: inputValue(),
    scrubbing: isScrubbing(),
  })

  const contextValue: NumberFieldRootContextValue = {
    inputRef,
    setInputElement,
    focusInput,
    minWithDefault,
    maxWithDefault,
    disabled,
    readOnly,
    id,
    form,
    setValue,
    incrementValue,
    getStepAmount,
    allowInputSyncRef,
    formatOptionsRef,
    valueRef,
    lastChangedValueRef,
    hasPendingCommitRef,
    name,
    nameProp,
    inputMode,
    getAllowedNonNumericKeys,
    min,
    max,
    setInputValue,
    locale,
    setIsScrubbing,
    state,
    onValueCommitted,
  }

  const handleHiddenInputChange = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.defaultPrevented || untrack(disabled) || untrack(readOnly)) {
      return
    }

    // Handle browser autofill.
    const nextValue = event.currentTarget.valueAsNumber
    const parsedValue = Number.isNaN(nextValue) ? null : nextValue
    const details = createChangeEventDetails(NUMBER_FIELD_REASONS.none, event)

    setValue(parsedValue, details)
    formContext.clearErrors(untrack(name))
    field.validation.change(lastChangedValueRef.current ?? parsedValue)
  }

  const rest = omit(
    props,
    'id',
    'min',
    'max',
    'smallStep',
    'step',
    'largeStep',
    'required',
    'disabled',
    'readOnly',
    'form',
    'name',
    'defaultValue',
    'value',
    'onValueChange',
    'onValueCommitted',
    'allowWheelScrub',
    'snapOnStep',
    'allowOutOfRange',
    'format',
    'locale',
    'inputRef',
    'render',
    'class',
    'style',
    'children',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NumberFieldRootState) => JSX.Element)(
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
    <NumberFieldRootContextProvider value={contextValue}>
      <Render
        data-scrubbing={isScrubbing() ? '' : undefined}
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
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {props.children}
      </Render>
      <input
        ref={[props.inputRef, assignHiddenInputRef]}
        type="number"
        form={form()}
        name={name()}
        value={value() ?? ''}
        min={min()}
        max={max()}
        step={stepProp()}
        disabled={disabled()}
        readonly={readOnly()}
        required={required()}
        aria-hidden="true"
        tabindex={-1}
        style={VISUALLY_HIDDEN_INPUT_STYLE}
        onFocus={() => focusInput()}
        onChange={handleHiddenInputChange}
      />
    </NumberFieldRootContextProvider>
  )
}

export namespace NumberFieldRoot {
  export type State = NumberFieldRootState
  export type Props = NumberFieldRootProps
  export type ChangeEventReason = NumberFieldRootChangeEventReason
  export type ChangeEventDetails = NumberFieldRootChangeEventDetails
  export type CommitEventReason = NumberFieldRootCommitEventReason
  export type CommitEventDetails = NumberFieldRootCommitEventDetails
}
