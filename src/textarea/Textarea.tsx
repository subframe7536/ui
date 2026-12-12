import { isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, onSettled, untrack, Show } from 'solid-js'

import { createChangeEventDetails } from '../internals/event-details'
import type { BaseUIChangeEventDetails } from '../internals/event-details'
import { composeHandlers } from '../internals/events'
import {
  resolveFieldAriaProps,
  useFieldRootContext,
  useRegisterFieldControl,
  useSetFieldFocused,
} from '../internals/field-root-context'
import type { FieldRootState } from '../internals/field-root-context'
import { useFormContext } from '../internals/form-context'
import { createFormResetListener } from '../internals/form-reset'
import { useLabelableContext, useLabelableId } from '../internals/labelable-provider'
import { REASONS } from '../internals/reasons'
import { Render } from '../internals/render'
import type { BaseUIComponentProps, ElementPropsOf } from '../internals/types'
import { mergeGetterState } from '../internals/utils'

function serializeValue(value: unknown): string | undefined {
  return value === undefined || value === null ? undefined : String(value)
}

function toOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

function supportsFieldSizing(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('field-sizing', 'content')
  )
}

/**
 * Sizes a textarea to its text content. Browsers that support `field-sizing: content`
 * handle it natively via CSS. Elsewhere, it measures `scrollHeight` on input, programmatic
 * `value` writes, form resets, and width changes via `ResizeObserver`.
 * CSS `min-height` and `max-height` bound its height in both modes.
 */
function fitTextareaContent(el: HTMLTextAreaElement): () => void {
  if (supportsFieldSizing()) {
    el.style.setProperty('field-sizing', 'content')
    return () => {
      el.style.removeProperty('field-sizing')
    }
  }

  let width = -1
  const fit = (): void => {
    el.style.height = 'auto'
    const borders = el.offsetHeight - el.clientHeight
    el.style.height = `${el.scrollHeight + borders}px`
  }

  fit()

  const ownDescriptor = Object.getOwnPropertyDescriptor(el, 'value')
  const baseDescriptor =
    ownDescriptor ?? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')

  let wrapperSetter: ((value: string) => void) | undefined
  if (baseDescriptor?.get && baseDescriptor.set) {
    const get = baseDescriptor.get
    const set = baseDescriptor.set
    wrapperSetter = (value: string) => {
      set.call(el, value)
      fit()
    }
    Object.defineProperty(el, 'value', {
      configurable: true,
      enumerable: baseDescriptor.enumerable,
      get() {
        return get.call(el)
      },
      set: wrapperSetter,
    })
  }

  const onInput = (): void => {
    fit()
  }
  el.addEventListener('input', onInput)

  const ownerDoc = el.ownerDocument
  let resetTimer: ReturnType<typeof setTimeout> | undefined
  const onDocumentReset = (event: Event): void => {
    if (event.target === el.form) {
      if (resetTimer !== undefined) {
        clearTimeout(resetTimer)
      }
      resetTimer = setTimeout(() => {
        resetTimer = undefined
        if (!event.defaultPrevented) {
          fit()
        }
      }, 0)
    }
  }
  ownerDoc.addEventListener('reset', onDocumentReset, true)

  const observer =
    typeof ResizeObserver === 'undefined'
      ? undefined
      : new ResizeObserver((entries) => {
          const entry = entries[0]
          if (!entry || entry.contentRect.width === width) {
            return
          }
          width = entry.contentRect.width
          fit()
        })
  observer?.observe(el)

  return () => {
    el.removeEventListener('input', onInput)
    ownerDoc.removeEventListener('reset', onDocumentReset, true)
    if (resetTimer !== undefined) {
      clearTimeout(resetTimer)
    }
    observer?.disconnect()
    if (wrapperSetter && Object.getOwnPropertyDescriptor(el, 'value')?.set === wrapperSetter) {
      if (ownDescriptor) {
        Object.defineProperty(el, 'value', ownDescriptor)
      } else {
        delete (el as { value?: string }).value
      }
    }
    el.style.removeProperty('height')
  }
}

export interface TextareaState extends FieldRootState, Record<string, unknown> {}

export type TextareaChangeEventReason = typeof REASONS.none

export type TextareaChangeEventDetails = BaseUIChangeEventDetails<TextareaChangeEventReason>

export interface TextareaProps extends BaseUIComponentProps<'textarea', TextareaState> {
  /**
   * Callback fired when the `value` changes. Use when controlled.
   */
  onValueChange?: ((value: string, eventDetails: Textarea.ChangeEventDetails) => void) | undefined
  /**
   * The default value of the textarea. Use when uncontrolled.
   */
  defaultValue?: ElementPropsOf<'textarea'>['value'] | undefined
  /**
   * The value of the textarea. Use when controlled.
   */
  value?: ElementPropsOf<'textarea'>['value'] | undefined
  /**
   * Whether the textarea automatically grows and shrinks to fit its text content.
   * Bound its height with CSS `min-height` and `max-height`; past `max-height`, the text scrolls.
   * Uses native CSS `field-sizing: content` when supported, falling back to measuring `scrollHeight`.
   * @default false
   */
  autoResize?: boolean | undefined
}

/**
 * A native multi-line textarea element that automatically works with [Field](/components/field)
 * and supports optional content-based auto-resizing.
 * Renders a `<textarea>` element.
 */
export function Textarea(props: TextareaProps): JSX.Element {
  const field = useFieldRootContext(true)
  const form = useFormContext()
  const labelable = useLabelableContext()

  const disabled = (): boolean => Boolean(field.disabled() || props.disabled)
  const propName = (): string | undefined => toOptionalString(props.name)
  const name = (): string | undefined => field.name() ?? propName()
  const id = useLabelableId({ id: () => props.id })

  const isControlled = (): boolean => props.value !== undefined
  const serializedValue = (): string | undefined => serializeValue(props.value)

  const [textareaElement, setTextareaElement] = createSignal<HTMLTextAreaElement | null>(null)
  let textareaEl: HTMLTextAreaElement | null = null
  let disposed = false
  onCleanup(() => {
    disposed = true
  })

  let uncontrolledValue = serializeValue(untrack(() => props.defaultValue)) ?? ''
  let lastEmittedValue = untrack(serializedValue) ?? uncontrolledValue

  const setFocused = useSetFieldFocused(disabled, textareaElement)

  const state: TextareaState = mergeGetterState(field.state, {
    get disabled() {
      return disabled()
    },
  })

  useRegisterFieldControl({
    field,
    enabled: () => !disabled(),
    id,
    name: propName,
    value: serializedValue,
    getControlElement: () => textareaEl,
    getValue: () => textareaEl?.value,
    onCleanup() {
      if (textareaEl && field.validation.getInputElement() === textareaEl) {
        field.validation.setInputElement(null)
      }
      textareaEl = null
    },
  })

  createEffect(
    () => [serializedValue(), textareaElement()] as const,
    ([controlledVal, el]) => {
      if (controlledVal !== undefined && el) {
        if (el.defaultValue !== controlledVal) {
          el.defaultValue = controlledVal
        }
        if (el.value !== controlledVal) {
          el.value = controlledVal
        }
      }
    },
  )

  createEffect(
    () => [Boolean(props.autoResize), textareaElement()] as const,
    ([autoResize, el]) => {
      if (!autoResize || !el) {
        return
      }
      return fitTextareaContent(el)
    },
  )

  onSettled(() => {
    if (!field.hasProvider) {
      return
    }
    const currentValue = untrack(serializedValue) ?? textareaEl?.value
    if (currentValue !== undefined) {
      field.setFilled(currentValue !== '')
    }
  })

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
      if (field.hasProvider) {
        field.setFilled(nextValue !== '')
        field.setDirty(nextValue !== (untrack(field.validityData).initialValue ?? ''))
      }
      form.clearErrors(untrack(name))
      field.validation.change(nextValue)
    },
    { defer: true },
  )

  createFormResetListener(textareaElement, (event) => {
    if (untrack(isControlled)) {
      const el = untrack(textareaElement)
      if (el) {
        el.defaultValue = untrack(serializedValue) ?? ''
      }
      return
    }

    const el = untrack(textareaElement)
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

  const assignRef = (el: HTMLTextAreaElement): void => {
    textareaEl = el
    field.validation.setInputElement(el)

    if (untrack(isControlled)) {
      const controlledVal = untrack(serializedValue) ?? ''
      el.value = controlledVal
      lastEmittedValue = controlledVal
    } else {
      const defaultVal = serializeValue(untrack(() => props.defaultValue))
      if (defaultVal !== undefined) {
        if (el.defaultValue !== defaultVal) {
          el.defaultValue = defaultVal
          el.value = defaultVal
        }
        uncontrolledValue = el.value
        lastEmittedValue = el.value
      } else {
        uncontrolledValue = el.value
        lastEmittedValue = el.value
      }
    }

    setTextareaElement(el)
  }

  const handleValueEvent = (
    event: Event & { currentTarget: HTMLTextAreaElement; target: Element },
  ): void => {
    const textareaValue = event.currentTarget.value
    const details = createChangeEventDetails(REASONS.none, event)
    props.onValueChange?.(textareaValue, details)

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

    uncontrolledValue = textareaValue
    lastEmittedValue = textareaValue

    field.setDirty(textareaValue !== (untrack(field.validityData).initialValue ?? ''))
    field.setFilled(textareaValue !== '')

    if (!event.defaultPrevented) {
      form.clearErrors(untrack(name))
      field.validation.change(textareaValue)
    }
  }

  const handleChange = (
    event: Event & { currentTarget: HTMLTextAreaElement; target: Element },
  ): void => {
    if (event.currentTarget.value !== lastEmittedValue) {
      handleValueEvent(event)
    }
  }

  const handleFocus = (): void => {
    setFocused(true)
  }

  const handleBlur = (
    event: FocusEvent & { currentTarget: HTMLTextAreaElement; target: Element },
  ): void => {
    field.setTouched(true)
    setFocused(false)

    if (untrack(field.validationMode) === 'onBlur') {
      const textareaValue = event.currentTarget.value
      void field.validation.commit(textareaValue)

      if (untrack(isControlled)) {
        queueMicrotask(() => {
          if (disposed) {
            return
          }
          const nextValue = textareaEl?.value
          if (
            nextValue !== undefined &&
            nextValue !== textareaValue &&
            nextValue !== (untrack(field.validityData).initialValue ?? '')
          ) {
            void field.validation.commit(nextValue)
          }
        })
      }
    }
  }

  const { ariaInvalid, ariaDescribedBy } = resolveFieldAriaProps({
    validation: field.validation,
    disabled,
    stateInvalid: () => state.valid === false,
    externalAriaInvalid: () => props['aria-invalid'],
    externalAriaDescribedBy: () => props['aria-describedby'],
    getAriaDescribedBy: labelable.getAriaDescribedBy,
  })

  const rest = omit(
    props,
    'ref',
    'id',
    'name',
    'disabled',
    'value',
    'defaultValue',
    'children',
    'onValueChange',
    'autoResize',
    'aria-invalid',
    'aria-describedby',
    'aria-labelledby',
    'onInput',
    'onChange',
    'onFocus',
    'onBlur',
  )

  const initialServerValue = isServer
    ? (untrack(serializedValue) ?? serializeValue(untrack(() => props.defaultValue)))
    : undefined

  return (
    <Render
      defaultTag="textarea"
      state={state}
      id={id()}
      name={name()}
      disabled={disabled()}
      aria-labelledby={props['aria-labelledby'] ?? labelable.labelId()}
      aria-invalid={ariaInvalid()}
      aria-describedby={ariaDescribedBy()}
      data-disabled={disabled()}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-dirty={state.dirty}
      data-touched={state.touched}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
      ref={[props.ref, assignRef]}
      onInput={
        composeHandlers(
          props.onInput as JSX.EventHandlerUnion<HTMLTextAreaElement, InputEvent> | undefined,
          handleValueEvent,
        ) as ElementPropsOf<'textarea'>['onInput']
      }
      onChange={
        composeHandlers(
          props.onChange as JSX.EventHandlerUnion<HTMLTextAreaElement, Event> | undefined,
          handleChange,
        ) as ElementPropsOf<'textarea'>['onChange']
      }
      onFocus={
        composeHandlers(
          props.onFocus as JSX.EventHandlerUnion<HTMLTextAreaElement, FocusEvent> | undefined,
          handleFocus,
        ) as ElementPropsOf<'textarea'>['onFocus']
      }
      onBlur={
        composeHandlers(
          props.onBlur as JSX.EventHandlerUnion<HTMLTextAreaElement, FocusEvent> | undefined,
          handleBlur,
        ) as ElementPropsOf<'textarea'>['onBlur']
      }
    >
      <Show when={isServer && props.children === undefined} fallback={props.children}>
        {initialServerValue}
      </Show>
    </Render>
  )
}

export namespace Textarea {
  export type Props = TextareaProps
  export type State = TextareaState
  export type ChangeEventReason = TextareaChangeEventReason
  export type ChangeEventDetails = TextareaChangeEventDetails
}
