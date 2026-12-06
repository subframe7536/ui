import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { createGenericEventDetails } from '../internals/event-details'
import type { BaseUIGenericEventDetails } from '../internals/event-details'
import { composeHandlers } from '../internals/events'
import { FormContextProvider } from '../internals/form-context'
import type {
  FormContextValue,
  FormErrors,
  FormRegistry,
  FormValidationMode,
} from '../internals/form-context'
import { REASONS } from '../internals/reasons'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../internals/types'
import { EMPTY_STATE } from '../internals/utils'

const EMPTY_ERRORS: FormErrors = Object.freeze({})

export type { FormErrors, FormValidationMode }

export type FormSubmitEventReason = typeof REASONS.none
export type FormSubmitEventDetails = BaseUIGenericEventDetails<FormSubmitEventReason>

export interface FormActions {
  validate: (fieldName?: string | undefined) => void
}

export interface FormState extends Record<string, unknown> {}

export interface FormProps<
  FormValues extends Record<string, any> = Record<string, any>,
> extends BaseUIComponentProps<'form', FormState> {
  /**
   * Determines when the form should be validated.
   * The `validationMode` prop on `<Field.Root>` takes precedence over this.
   *
   * - `onSubmit` (default): validates the field when the form is submitted, afterwards fields will re-validate on change.
   * - `onBlur`: validates a field when it loses focus.
   * - `onChange`: validates the field on every change to its value.
   *
   * @default 'onSubmit'
   */
  validationMode?: FormValidationMode | undefined
  /**
   * Validation errors returned externally, typically after submission by a server or a form action.
   * This should be an object where keys correspond to the `name` attribute on `<Field.Root>`,
   * and values correspond to error(s) related to that field.
   */
  errors?: FormErrors | undefined
  /**
   * Event handler called when errors are cleared.
   */
  onClearErrors?: ((errors: FormErrors) => void) | undefined
  /**
   * Event handler called when the form is submitted.
   * `preventDefault()` is called on the native submit event when used.
   */
  onFormSubmit?:
    | ((formValues: FormValues, eventDetails: FormSubmitEventDetails) => void)
    | undefined
  /**
   * Disables native browser constraint validation when `true`.
   * Alias for Solid's native `novalidate` attribute.
   * @default true
   */
  noValidate?: boolean | undefined
  /**
   * A ref to imperative actions.
   * - `validate`: Validates all fields when called. Optionally pass a field name to validate a single field.
   */
  actionsRef?: ((actions: FormActions) => void) | { current: FormActions | null } | undefined
}

/**
 * A native form element with consolidated error handling.
 * Renders a `<form>` element.
 *
 * Documentation: [Base UI Form](https://base-ui.com/react/components/form)
 */
export function Form<FormValues extends Record<string, any> = Record<string, any>>(
  props: FormProps<FormValues>,
): JSX.Element {
  const formRef: { current: FormRegistry } = {
    current: {
      fields: new Map(),
    },
  }
  const elementRef: { current: HTMLFormElement | null } = { current: null }
  const submittedRef = { current: false }
  const submitCountRef = { current: 0 }

  const [submitAttempted, setSubmitAttempted] = createSignal(false)
  const [errors, setErrors] = createSignal<FormErrors>(untrack(() => props.errors) ?? EMPTY_ERRORS)

  const validationMode = (): FormValidationMode => props.validationMode ?? 'onSubmit'

  function focusFirstInvalid(): boolean {
    let hasInvalid = false
    let firstControl: HTMLElement | null = null
    const currentErrors = untrack(errors)
    for (const field of formRef.current.fields.values()) {
      const externalError =
        field.name !== undefined && Object.hasOwn(currentErrors, field.name)
          ? currentErrors[field.name]
          : undefined
      const hasExternalError = Boolean(
        Array.isArray(externalError) ? externalError.length : externalError,
      )
      if (field.validityData.state.valid !== false && !hasExternalError) {
        continue
      }
      hasInvalid = true
      const control = field.controlRef.current
      if (control && (!firstControl || comesBeforeInSameTree(control, firstControl))) {
        firstControl = control
      }
    }
    if (firstControl) {
      firstControl.focus()
      if (firstControl.tagName === 'INPUT') {
        ;(firstControl as HTMLInputElement).select()
      }
      return true
    }
    return hasInvalid
  }

  createEffect(
    () => props.errors,
    (nextErrors) => {
      setErrors(nextErrors ?? EMPTY_ERRORS)
    },
  )

  createEffect(
    () => errors(),
    () => {
      if (!submittedRef.current) {
        return
      }
      submittedRef.current = false
      focusFirstInvalid()
    },
  )

  const actions: FormActions = {
    validate(fieldName?: string) {
      if (fieldName) {
        for (const field of formRef.current.fields.values()) {
          if (field.name === fieldName) {
            field.validate()
            break
          }
        }
      } else {
        formRef.current.fields.forEach((field) => {
          field.validate()
        })
      }
    },
  }

  createEffect(
    () => props.actionsRef,
    (ref) => {
      if (typeof ref === 'function') {
        ref(actions)
        return
      }
      if (ref) {
        ref.current = actions
        return () => {
          if (ref.current === actions) {
            ref.current = null
          }
        }
      }
    },
  )

  const clearErrors = (name: string | undefined) => {
    let updatedErrors: FormErrors | undefined
    setErrors((previousErrors) => {
      if (!name) {
        if (Object.keys(previousErrors).length === 0) {
          return previousErrors
        }
        updatedErrors = {}
        return EMPTY_ERRORS
      }
      if (!Object.hasOwn(previousErrors, name)) {
        return previousErrors
      }
      const nextErrors = { ...previousErrors }
      delete nextErrors[name]
      updatedErrors = nextErrors
      return nextErrors
    })
    if (updatedErrors !== undefined) {
      props.onClearErrors?.(updatedErrors)
    }
  }

  const contextValue: FormContextValue = {
    elementRef,
    formRef,
    validationMode,
    errors,
    clearErrors,
    submitAttempted,
    submitCountRef,
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'validationMode',
    'errors',
    'onClearErrors',
    'onSubmit',
    'onFormSubmit',
    'noValidate',
    'novalidate',
    'actionsRef',
  )

  const Render = (p: RenderElementProps<'form'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FormState) => JSX.Element)(
          p as Record<string, unknown>,
          EMPTY_STATE,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <form {...(p as ElementPropsOf<'form'>)} />
  }

  return (
    <FormContextProvider value={contextValue}>
      <Render
        novalidate={props.noValidate ?? props.novalidate ?? true}
        {...rest}
        ref={[
          props.ref,
          (el: HTMLFormElement) => {
            elementRef.current = el
          },
        ]}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
        onSubmit={(event) => {
          submitCountRef.current += 1
          setSubmitAttempted(true)

          // Async validation isn't supported to stop the submit event.
          formRef.current.fields.forEach((field) => {
            field.validate()
          })

          if (focusFirstInvalid()) {
            event.preventDefault()
            return
          }

          submittedRef.current = true

          // oxlint-disable-next-line subf/solid-reactivity -- callback runs inside an event handler, not during render
          composeHandlers(props.onSubmit, (baseEvent) => {
            if (props.onFormSubmit) {
              baseEvent.preventDefault()

              const formValues = {} as FormValues
              formRef.current.fields.forEach((field) => {
                if (field.name) {
                  ;(formValues as Record<string, unknown>)[field.name] = field.getValue()
                }
              })

              props.onFormSubmit(formValues, createGenericEventDetails(REASONS.none, baseEvent))
            }
          })(event)
        }}
      />
    </FormContextProvider>
  )
}

export namespace Form {
  export type Props<FormValues extends Record<string, any> = Record<string, any>> =
    FormProps<FormValues>
  export type State = FormState
  export type Actions = FormActions
  export type ValidationMode = FormValidationMode
  export type SubmitEventReason = FormSubmitEventReason
  export type SubmitEventDetails = FormSubmitEventDetails
  export type Values<FormValues extends Record<string, any> = Record<string, any>> = FormValues
}

function comesBeforeInSameTree(element: Node, reference: Node): boolean {
  const position = element.compareDocumentPosition(reference)
  return (
    (position & Node.DOCUMENT_POSITION_DISCONNECTED) === 0 &&
    (position & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
  )
}
