import { dynamic, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

import { createChangeEventDetails, createGenericEventDetails } from '../../internals/event-details'
import { composeHandlers } from '../../internals/events'
import { useFieldRootContext, useSetFieldFocused } from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import { useLabelableContext } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { NumberFieldRootState } from '../root/NumberFieldRoot'
import { useNumberFieldRootContext } from '../root/NumberFieldRootContext'
import { NUMBER_FIELD_REASONS } from '../utils/constants'
import { formatNumber } from '../utils/formatNumber'
import {
  ANY_MINUS_DETECT_RE,
  ANY_MINUS_RE,
  ANY_PLUS_DETECT_RE,
  ANY_PLUS_RE,
  FORMAT_CONTROL_DETECT_RE,
  getNumberLocaleDetails,
  isNumeralChar,
  parseNumber,
} from '../utils/parse'
import { hasNumberFormatRoundingOptions, removeFloatingPointErrors } from '../utils/validate'

const NAVIGATE_KEYS = new Set([
  'Backspace',
  'Delete',
  'ArrowLeft',
  'ArrowRight',
  'Tab',
  'Enter',
  'Escape',
])

function toOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

export interface NumberFieldInputState extends NumberFieldRootState {}

export interface NumberFieldInputProps extends BaseUIComponentProps<
  'input',
  NumberFieldInputState
> {
  /**
   * A user-friendly description of the input's role for assistive tech. This is a role
   * description, not an accessible name — use `Field.Label` or `aria-label` to name the control.
   * @default 'Number field'
   */
  'aria-roledescription'?: JSX.AriaAttributes['aria-roledescription'] | undefined
}

/**
 * The native input control in the number field.
 * Renders an `<input>` element.
 *
 * Documentation: [Base UI Number Field](https://base-ui.com/react/components/number-field)
 */
export function NumberFieldInput(props: NumberFieldInputProps): JSX.Element {
  const root = useNumberFieldRootContext()
  const field = useFieldRootContext(true)
  const formContext = useFormContext()
  const labelable = useLabelableContext()

  const [inputElement, setInputElement] = createSignal<HTMLInputElement | null>(null)
  const controlSource = Symbol('number-field-input')
  const setFocused = useSetFieldFocused(root.disabled, inputElement)

  const blockRevalidationRef = { current: false }
  const pendingCaretRef: { current: number | null } = { current: null }

  createEffect(
    () => ({
      enabled: !root.disabled(),
      id: root.id(),
      name: root.nameProp(),
      value: root.state().value,
    }),
    ({ enabled, id: currentId, name: currentPropName, value: currentValue }) => {
      if (!enabled) {
        field.registerFieldControl(controlSource, undefined)
        return
      }
      field.registerFieldControl(controlSource, {
        controlRef: root.inputRef,
        id: currentId,
        name: currentPropName,
        value: currentValue,
      })
    },
  )

  onCleanup(() => {
    if (isServer) {
      return
    }
    field.registerFieldControl(controlSource, undefined)
    if (root.inputRef.current === untrack(inputElement)) {
      root.inputRef.current = null
      root.setInputElement(null)
    }
  })

  // Keep DOM input value synchronized with reactive `inputValue`, and restore caret after paste.
  createEffect(
    () => [root.state().inputValue, inputElement()] as const,
    ([currentInputValue, el]) => {
      if (!el) {
        return
      }
      if (el.value !== currentInputValue) {
        el.value = currentInputValue
      }
      if (pendingCaretRef.current !== undefined && pendingCaretRef.current !== null) {
        const caret = pendingCaretRef.current
        pendingCaretRef.current = null
        try {
          el.setSelectionRange(caret, caret)
        } catch {
          // Ignore selection errors on unsupported input types.
        }
      }
    },
  )

  // Revalidate and clear form errors when the numeric value changes.
  let previousValue = untrack(() => root.state().value)
  createEffect(
    () => root.state().value,
    (nextValue) => {
      if (Object.is(nextValue, previousValue)) {
        return
      }
      previousValue = nextValue
      formContext.clearErrors(untrack(root.name))

      if (blockRevalidationRef.current && !field.shouldValidateOnChange()) {
        blockRevalidationRef.current = false
        return
      }

      field.validation.change(nextValue)
    },
  )

  const assignRef = (el: HTMLInputElement): void => {
    root.inputRef.current = el
    root.setInputElement(el)
    setInputElement(el)
    el.value = untrack(() => root.state().inputValue)
  }

  const handleFocus = (
    event: FocusEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.defaultPrevented || untrack(() => root.state().disabled)) {
      return
    }
    setFocused(true)
  }

  const handleBlur = (
    event: FocusEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    const currentState = untrack(root.state)
    if (event.defaultPrevented || currentState.disabled) {
      return
    }

    field.setTouched(true)
    setFocused(false)

    if (currentState.readOnly) {
      return
    }

    const hadManualInput = !root.allowInputSyncRef.current
    const hadPendingProgrammaticChange = root.hasPendingCommitRef.current

    root.allowInputSyncRef.current = true

    const currentInputValue = currentState.inputValue
    const currentValue = currentState.value
    const currentLocale = untrack(root.locale)

    if (currentInputValue.trim() === '') {
      const clearDetails = createChangeEventDetails(NUMBER_FIELD_REASONS.inputClear, event)
      root.setValue(null, clearDetails)
      if (clearDetails.isCanceled) {
        return
      }
      if (untrack(field.validationMode) === 'onBlur') {
        void field.validation.commit(null)
      }
      if (hadManualInput || hadPendingProgrammaticChange || currentValue !== null) {
        root.onValueCommitted(
          null,
          createGenericEventDetails(NUMBER_FIELD_REASONS.inputClear, event),
        )
      }
      return
    }

    const formatOptions = root.formatOptionsRef.current

    let committed = hadManualInput
      ? parseNumber(currentInputValue, currentLocale, formatOptions)
      : currentValue
    if (hadManualInput && committed === null) {
      return
    }

    if (committed !== null && hasNumberFormatRoundingOptions(formatOptions)) {
      committed = removeFloatingPointErrors(committed, formatOptions)
    }

    const nextEventDetails = createGenericEventDetails(NUMBER_FIELD_REASONS.inputBlur, event)
    const shouldUpdateValue = currentValue !== committed && !Number.isNaN(committed)
    const shouldCommit = hadManualInput || shouldUpdateValue || hadPendingProgrammaticChange

    let committedValue = committed
    if (shouldUpdateValue) {
      const changeDetails = createChangeEventDetails(NUMBER_FIELD_REASONS.inputBlur, event)
      blockRevalidationRef.current = true
      root.setValue(committed, changeDetails)
      if (changeDetails.isCanceled) {
        blockRevalidationRef.current = false
        return
      }
      committedValue = root.lastChangedValueRef.current
      if (committedValue === currentValue) {
        blockRevalidationRef.current = false
      }
    }
    if (untrack(field.validationMode) === 'onBlur') {
      void field.validation.commit(committedValue)
    }
    if (shouldCommit) {
      root.onValueCommitted(committedValue, nextEventDetails)
    }

    const canonicalText = formatNumber(committedValue, currentLocale, formatOptions)
    if (currentInputValue !== canonicalText) {
      root.setInputValue(canonicalText)
    }
  }

  const handleTextUpdate = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.defaultPrevented) {
      return
    }

    const targetValue = event.currentTarget.value
    const currentInputValue = untrack(() => root.state().inputValue)

    if (targetValue.trim() === '') {
      root.allowInputSyncRef.current = false
      root.setInputValue(targetValue)
      root.setValue(null, createChangeEventDetails(NUMBER_FIELD_REASONS.inputClear, event))
      return
    }

    const allowedNonNumericKeys = root.getAllowedNonNumericKeys()
    const isValidCharacterString = Array.from(targetValue).every(
      (ch) =>
        isNumeralChar(ch) ||
        ANY_MINUS_DETECT_RE.test(ch) ||
        allowedNonNumericKeys.has(ch) ||
        FORMAT_CONTROL_DETECT_RE.test(ch),
    )

    if (!isValidCharacterString) {
      // Revert invalid characters in the DOM element immediately.
      event.currentTarget.value = currentInputValue
      return
    }

    root.allowInputSyncRef.current = false
    const parsedValue = parseNumber(
      targetValue,
      untrack(root.locale),
      root.formatOptionsRef.current,
    )

    root.setInputValue(targetValue)

    if (parsedValue !== null) {
      root.setValue(parsedValue, createChangeEventDetails(NUMBER_FIELD_REASONS.inputChange, event))
    }
  }

  const handleInput = (
    event: InputEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    handleTextUpdate(event)
  }

  const handleChange = (
    event: Event & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    if (event.currentTarget.value !== untrack(() => root.state().inputValue)) {
      handleTextUpdate(event)
    }
  }

  const handleKeyDown = (
    event: KeyboardEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    const currentState = untrack(root.state)
    if (event.defaultPrevented || currentState.readOnly || currentState.disabled) {
      return
    }

    const hadManualInput = !root.allowInputSyncRef.current
    const allowedNonNumericKeys = root.getAllowedNonNumericKeys()
    let isAllowedNonNumericKey = allowedNonNumericKeys.has(event.key)

    const currentLocale = untrack(root.locale)
    const { decimal, currency, percentSign } = getNumberLocaleDetails(
      currentLocale,
      root.formatOptionsRef.current,
    )

    const currentInputValue = currentState.inputValue
    const selectionStart = event.currentTarget.selectionStart
    const selectionEnd = event.currentTarget.selectionEnd
    const isAllSelected = selectionStart === 0 && selectionEnd === currentInputValue.length

    const selectionContainsIndex = (index: number) =>
      selectionStart !== undefined &&
      selectionStart !== null &&
      selectionEnd !== undefined &&
      selectionEnd !== null &&
      index >= selectionStart &&
      index < selectionEnd

    const signGroups = [
      [ANY_MINUS_DETECT_RE, ANY_MINUS_RE],
      [ANY_PLUS_DETECT_RE, ANY_PLUS_RE],
    ] as const
    for (const [detectRe, globalRe] of signGroups) {
      if (
        detectRe.test(event.key) &&
        Array.from(allowedNonNumericKeys).some((k) => detectRe.test(k))
      ) {
        const existingIndex = currentInputValue.search(globalRe)
        const isReplacingExisting = existingIndex !== -1 && selectionContainsIndex(existingIndex)
        isAllowedNonNumericKey =
          (!ANY_MINUS_DETECT_RE.test(currentInputValue) &&
            !ANY_PLUS_DETECT_RE.test(currentInputValue)) ||
          isAllSelected ||
          isReplacingExisting
      }
    }

    for (const symbol of [decimal, currency, percentSign]) {
      if (symbol && event.key === symbol) {
        const symbolIndex = currentInputValue.indexOf(symbol)
        const isSymbolHighlighted = selectionContainsIndex(symbolIndex)
        isAllowedNonNumericKey = symbolIndex === -1 || isAllSelected || isSymbolHighlighted
      }
    }

    const isNavigateKey = NAVIGATE_KEYS.has(event.key)
    const isStepKey = event.key === 'ArrowUp' || event.key === 'ArrowDown'

    if (
      event.which === 229 ||
      (event.altKey && !isStepKey) ||
      event.ctrlKey ||
      event.metaKey ||
      isAllowedNonNumericKey ||
      isNumeralChar(event.key) ||
      isNavigateKey
    ) {
      return
    }

    const currentMin = untrack(root.min)
    const currentMax = untrack(root.max)
    let boundaryValue: number | null = null
    if (event.key === 'Home' && currentMin !== undefined && currentMin !== null) {
      boundaryValue = currentMin
    } else if (event.key === 'End' && currentMax !== undefined && currentMax !== null) {
      boundaryValue = currentMax
    }

    if (event.key.length > 1 && !isStepKey && boundaryValue === null) {
      return
    }

    const currentValue = hadManualInput
      ? parseNumber(currentInputValue, currentLocale, root.formatOptionsRef.current)
      : null

    const amount = root.getStepAmount(event)

    event.preventDefault()
    event.stopPropagation()

    const commitDetails = createGenericEventDetails(NUMBER_FIELD_REASONS.keyboard, event)

    let changed = false
    if (isStepKey || boundaryValue !== null) {
      root.allowInputSyncRef.current = true
    }
    if (isStepKey) {
      if (!hadManualInput) {
        root.lastChangedValueRef.current = root.valueRef.current
      }
      changed = root.incrementValue(amount, {
        direction: event.key === 'ArrowUp' ? 1 : -1,
        currentValue,
        event,
        reason: NUMBER_FIELD_REASONS.keyboard,
      })
    } else if (boundaryValue !== null) {
      changed = root.setValue(
        boundaryValue,
        createChangeEventDetails(NUMBER_FIELD_REASONS.keyboard, event),
      )
    }

    if (changed) {
      root.onValueCommitted(root.lastChangedValueRef.current, commitDetails)
    }
  }

  const handlePaste = (
    event: ClipboardEvent & { currentTarget: HTMLInputElement; target: Element },
  ): void => {
    const currentState = untrack(root.state)
    if (event.defaultPrevented || currentState.readOnly || currentState.disabled) {
      return
    }

    let pastedData: string
    try {
      pastedData = event.clipboardData?.getData('text/plain') ?? ''
    } catch {
      return
    }

    event.preventDefault()

    const input = event.currentTarget
    const selectionStart = input.selectionStart ?? currentState.inputValue.length
    const selectionEnd = input.selectionEnd ?? currentState.inputValue.length
    const nextText =
      currentState.inputValue.slice(0, selectionStart) +
      pastedData +
      currentState.inputValue.slice(selectionEnd)

    const parsedValue = parseNumber(nextText, untrack(root.locale), root.formatOptionsRef.current)

    if (parsedValue !== null) {
      root.allowInputSyncRef.current = false
      pendingCaretRef.current = selectionStart + pastedData.length
      root.setValue(
        parsedValue,
        createChangeEventDetails(NUMBER_FIELD_REASONS.inputPaste, event as never),
      )
      root.setInputValue(nextText)
    }
  }

  const externalAriaDescribedBy = (): string | undefined =>
    toOptionalString(props['aria-describedby'])

  const validationProps = (): Record<string, unknown> =>
    field.validation.getValidationProps(root.state().disabled, {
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
    return !root.state().disabled && field.invalid() ? 'true' : undefined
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
    'form',
    'required',
    'disabled',
    'readonly',
    'inputmode',
    'value',
    'type',
    'autocomplete',
    'autocorrect',
    'spellcheck',
    'aria-roledescription',
    'aria-invalid',
    'aria-labelledby',
    'aria-describedby',
    'onFocus',
    'onBlur',
    'onInput',
    'onChange',
    'onKeyDown',
    'onPaste',
  )

  const Render = (p: RenderElementProps<'input'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: NumberFieldInputState) => JSX.Element)(
          p as Record<string, unknown>,
          root.state(),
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
      id={props.id ?? root.id()}
      form={props.form ?? root.form()}
      required={props.required ?? root.state().required}
      disabled={props.disabled ?? root.state().disabled}
      readonly={props.readonly ?? root.state().readOnly}
      inputmode={props.inputmode ?? root.inputMode()}
      value={root.state().inputValue}
      type={props.type ?? 'text'}
      autocomplete={props.autocomplete ?? 'off'}
      autocorrect={props.autocorrect ?? 'off'}
      spellcheck={props.spellcheck ?? ('false' as unknown as boolean)}
      aria-roledescription={props['aria-roledescription'] ?? 'Number field'}
      aria-invalid={ariaInvalid()}
      aria-labelledby={props['aria-labelledby'] ?? labelable.labelId()}
      aria-describedby={ariaDescribedBy()}
      data-scrubbing={root.state().scrubbing ? '' : undefined}
      data-disabled={root.state().disabled ? '' : undefined}
      data-readonly={root.state().readOnly ? '' : undefined}
      data-required={root.state().required ? '' : undefined}
      data-valid={root.state().valid === true ? '' : undefined}
      data-invalid={root.state().valid === false ? '' : undefined}
      data-touched={root.state().touched ? '' : undefined}
      data-dirty={root.state().dirty ? '' : undefined}
      data-filled={root.state().filled ? '' : undefined}
      data-focused={root.state().focused ? '' : undefined}
      {...rest}
      ref={[props.ref, assignRef]}
      class={typeof props.class === 'function' ? props.class(root.state()) : props.class}
      style={typeof props.style === 'function' ? props.style(root.state()) : props.style}
      onFocus={composeHandlers(props.onFocus as any, handleFocus)}
      onBlur={composeHandlers(props.onBlur as any, handleBlur)}
      onInput={composeHandlers(props.onInput as any, handleInput)}
      onChange={composeHandlers(props.onChange as any, handleChange)}
      onKeyDown={composeHandlers(props.onKeyDown, handleKeyDown)}
      onPaste={composeHandlers(props.onPaste, handlePaste)}
    />
  )
}

export namespace NumberFieldInput {
  export type State = NumberFieldInputState
  export type Props = NumberFieldInputProps
}
