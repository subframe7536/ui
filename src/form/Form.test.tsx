import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createEffect, createSignal, flush, onCleanup } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DEFAULT_VALIDITY_STATE } from '../internals/field-root-context'
import type { FieldValidityData } from '../internals/field-root-context'
import { useFormContext } from '../internals/form-context'
import type { FormFieldRegistration } from '../internals/form-context'
import { REASONS } from '../internals/reasons'

import { Form } from './index'
import type { FormActions, FormErrors, FormValidationMode } from './index'

function TestField(props: {
  id: string
  name?: string
  initialValue?: string
  required?: boolean
  validate?: (value: string) => string | null
  testId?: string
}) {
  const formCtx = useFormContext()
  const [value, setValue] = createSignal(props.initialValue ?? '')
  const controlRef: { current: HTMLInputElement | null } = { current: null }

  const validityData: FieldValidityData = {
    state: { ...DEFAULT_VALIDITY_STATE },
    error: '',
    errors: [],
    value: props.initialValue ?? '',
    initialValue: props.initialValue ?? '',
  }

  const runValidation = () => {
    const currentVal = value()
    const customError = props.validate?.(currentVal) ?? null
    const externalErr = props.name ? formCtx.errors()[props.name] : undefined
    const missing = Boolean(props.required && !currentVal)

    const errorsList: Array<string> = []
    if (customError) {
      errorsList.push(customError)
    }
    if (missing) {
      errorsList.push('Value is missing')
    }
    if (externalErr) {
      if (Array.isArray(externalErr)) {
        errorsList.push(...externalErr)
      } else {
        errorsList.push(externalErr)
      }
    }

    const isValid = errorsList.length === 0
    validityData.state = {
      ...DEFAULT_VALIDITY_STATE,
      valueMissing: missing,
      customError: Boolean(customError || externalErr),
      valid: isValid,
    }
    validityData.errors = errorsList
    validityData.error = errorsList[0] ?? ''
    validityData.value = currentVal
  }

  const registration: FormFieldRegistration = {
    name: props.name,
    validate: runValidation,
    validityData,
    controlRef,
    getValue: () => value(),
  }

  formCtx.formRef.current.fields.set(props.id, registration)

  createEffect(
    () => (props.name ? formCtx.errors()[props.name] : undefined),
    (externalErr) => {
      if (externalErr) {
        validityData.state = {
          ...validityData.state,
          customError: true,
          valid: false,
        }
        validityData.errors = Array.isArray(externalErr) ? externalErr : [externalErr]
        validityData.error = validityData.errors[0] ?? ''
      }
    },
  )

  onCleanup(() => {
    formCtx.formRef.current.fields.delete(props.id)
  })

  return (
    <input
      ref={(el) => {
        controlRef.current = el
      }}
      data-testid={props.testId ?? props.id}
      name={props.name}
      required={props.required}
      value={value()}
      onInput={(e) => {
        setValue(e.currentTarget.value)
        if (props.name) {
          formCtx.clearErrors(props.name)
        }
      }}
    />
  )
}

describe('<Form />', () => {
  it('renders a native form with noValidate by default and composes ref', () => {
    let capturedRef: HTMLFormElement | undefined

    render(() => (
      <Form
        data-testid="form"
        ref={(el) => {
          capturedRef = el
        }}
      />
    ))

    const form = screen.getByTestId('form') as HTMLFormElement
    expect(form.tagName).toBe('FORM')
    expect(form.noValidate).toBe(true)
    expect(capturedRef).toBe(form)
  })

  it('allows overriding noValidate={false}', () => {
    render(() => <Form data-testid="form" noValidate={false} />)
    const form = screen.getByTestId('form') as HTMLFormElement
    expect(form.noValidate).toBe(false)
  })

  it('does not submit when registered fields are invalid and focuses + selects the first invalid input', () => {
    const onSubmit = vi.fn<(...args: Array<any>) => any>()
    const onFormSubmit = vi.fn<(...args: Array<any>) => any>()
    const selectSpy = vi.spyOn(HTMLInputElement.prototype, 'select')

    try {
      render(() => (
        <Form data-testid="form" onSubmit={onSubmit} onFormSubmit={onFormSubmit}>
          <TestField id="field-1" name="first" validate={() => 'Invalid first'} />
          <TestField id="field-2" name="second" required />
          <button type="submit">Submit</button>
        </Form>
      ))

      fireEvent.submit(screen.getByTestId('form'))

      expect(onSubmit).not.toHaveBeenCalled()
      expect(onFormSubmit).not.toHaveBeenCalled()
      expect(document.activeElement).toBe(screen.getByTestId('field-1'))
      expect(selectSpy).toHaveBeenCalledTimes(1)
    } finally {
      selectSpy.mockRestore()
    }
  })

  it('calls onFormSubmit with collected formValues and REASONS.none event details, and prevents default', () => {
    const onFormSubmit = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Form<{ email: string; role: string }> data-testid="form" onFormSubmit={onFormSubmit}>
        <TestField id="email" name="email" initialValue="alice@example.com" />
        <TestField id="role" name="role" initialValue="admin" />
        <button type="submit">Submit</button>
      </Form>
    ))

    const form = screen.getByTestId('form')
    const submitEvent = new Event('submit', { bubbles: true, cancelable: true })
    form.dispatchEvent(submitEvent)
    flush()

    expect(submitEvent.defaultPrevented).toBe(true)
    expect(onFormSubmit).toHaveBeenCalledTimes(1)
    const [values, details] = onFormSubmit.mock.calls[0]!
    expect(values).toEqual({ email: 'alice@example.com', role: 'admin' })
    expect(details.reason).toBe(REASONS.none)
    expect(details.event).toBe(submitEvent)
  })

  it('propagates validationMode and errors reactively and invokes onClearErrors', () => {
    const [mode, setMode] = createSignal<FormValidationMode>('onSubmit')
    const [errors, setErrors] = createSignal<FormErrors>({
      email: 'Server error',
      username: 'Taken',
    })
    const onClearErrors = vi.fn<(...args: Array<any>) => any>((next: FormErrors) => {
      setErrors(next)
    })

    function Inspector() {
      const ctx = useFormContext()
      return (
        <div
          data-testid="inspector"
          data-mode={ctx.validationMode()}
          data-email-error={String(ctx.errors().email ?? '')}
          data-username-error={String(ctx.errors().username ?? '')}
        />
      )
    }

    render(() => (
      <Form
        data-testid="form"
        validationMode={mode()}
        errors={errors()}
        onClearErrors={onClearErrors}
      >
        <TestField id="email" name="email" initialValue="a@b.com" />
        <TestField id="username" name="username" initialValue="ada" />
        <Inspector />
      </Form>
    ))

    const inspector = screen.getByTestId('inspector')
    expect(inspector.getAttribute('data-mode')).toBe('onSubmit')
    expect(inspector.getAttribute('data-email-error')).toBe('Server error')

    setMode('onBlur')
    flush()
    expect(inspector.getAttribute('data-mode')).toBe('onBlur')

    fireEvent.input(screen.getByTestId('email'), { target: { value: 'new@b.com' } })
    expect(onClearErrors).toHaveBeenCalledWith({ username: 'Taken' })
    expect(inspector.getAttribute('data-email-error')).toBe('')
  })

  it('focuses the first invalid field when external errors arrive after submission', () => {
    const [errors, setErrors] = createSignal<FormErrors>({})

    render(() => (
      <Form
        data-testid="form"
        errors={errors()}
        onFormSubmit={() => {
          setErrors({ email: 'Already registered' })
        }}
      >
        <TestField id="email" name="email" initialValue="taken@example.com" />
      </Form>
    ))

    fireEvent.submit(screen.getByTestId('form'))
    expect(document.activeElement).toBe(screen.getByTestId('email'))
  })

  it('supports actionsRef.validate() for all fields and a single field name', () => {
    const validateA = vi.fn<(...args: Array<any>) => any>(() => null)
    const validateB = vi.fn<(...args: Array<any>) => any>(() => null)
    let actions: FormActions | undefined

    render(() => (
      <Form
        actionsRef={(a) => {
          actions = a
        }}
      >
        <TestField id="a" name="first" validate={validateA} />
        <TestField id="b" name="second" validate={validateB} />
      </Form>
    ))

    actions?.validate('second')
    expect(validateA).not.toHaveBeenCalled()
    expect(validateB).toHaveBeenCalledTimes(1)

    actions?.validate()
    expect(validateA).toHaveBeenCalledTimes(1)
    expect(validateB).toHaveBeenCalledTimes(2)
  })
})
