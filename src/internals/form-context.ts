import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'
import type { FieldValidityData } from './field-root-context'

/**
 * Determines when a form or field should be validated.
 *
 * - `'onSubmit'` (default): validates the field when the form is submitted, afterwards fields re-validate on change.
 * - `'onBlur'`: validates a field when it loses focus.
 * - `'onChange'`: validates the field on every change to its value.
 */
export type FormValidationMode = 'onSubmit' | 'onBlur' | 'onChange'

/**
 * External validation errors keyed by field `name`, typically returned after submission
 * by a server or form action. Each entry may be a single message or an array of messages.
 */
export type FormErrors = Record<string, string | Array<string>>

/**
 * Registry entry stored for each field participating in a surrounding `<Form>`.
 */
export interface FormFieldRegistration {
  /**
   * Identifies the field when the form is submitted or validated.
   */
  name: string | undefined
  /**
   * After this returns, the field registry entry reflects the latest synchronous
   * validity verdict. Async validators do not block submit.
   */
  validate: () => void
  /**
   * Latest validity snapshot reported by the field.
   */
  validityData: FieldValidityData
  /**
   * Mutable reference to the field's focusable control element.
   */
  controlRef: { current: HTMLElement | null }
  /**
   * Returns the field's current value for `onFormSubmit` aggregation.
   */
  getValue: () => unknown
}

/**
 * Mutable registry shared by `<Form>` and its registered fields.
 */
export interface FormRegistry {
  fields: Map<string, FormFieldRegistration>
}

/**
 * Reactive context value provided by `<Form>` to descendant `<Field.Root>` instances
 * and form controls.
 */
export interface FormContextValue {
  /**
   * External validation errors keyed by field `name`.
   */
  errors: Accessor<FormErrors>
  /**
   * Clears external errors for the given field `name` (or all errors when `undefined`).
   */
  clearErrors: (name: string | undefined) => void
  /**
   * Mutable reference to the `<form>` DOM element.
   */
  elementRef: { current: HTMLFormElement | null }
  /**
   * Mutable reference holding the map of registered fields in this form.
   */
  formRef: { current: FormRegistry }
  /**
   * Validation mode inherited by descendant fields.
   */
  validationMode: Accessor<FormValidationMode>
  /**
   * Whether the user has attempted to submit this form at least once.
   */
  submitAttempted: Accessor<boolean>
  /**
   * Mutable counter tracking how many times submission has been attempted.
   */
  submitCountRef: { current: number }
}

const NOOP = () => {}
const EMPTY_ERRORS: FormErrors = Object.freeze({})

/**
 * Default fallback context value used when `useFormContext()` is called outside `<Form>`.
 */
export const DEFAULT_FORM_CONTEXT: FormContextValue = {
  elementRef: { current: null },
  formRef: {
    current: {
      fields: new Map(),
    },
  },
  errors: () => EMPTY_ERRORS,
  clearErrors: NOOP,
  validationMode: () => 'onSubmit',
  submitAttempted: () => false,
  submitCountRef: { current: 0 },
}

export const [FormContextProvider, useFormContext] = createContextProvider<FormContextValue>(
  'Form',
  DEFAULT_FORM_CONTEXT,
)

/**
 * Alias for `FormContextProvider` matching upstream Base UI context naming.
 */
export const FormContext = FormContextProvider
