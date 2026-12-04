import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DEFAULT_FIELD_VALIDITY_DATA } from './field-root-context'
import {
  DEFAULT_FORM_CONTEXT,
  FormContext,
  FormContextProvider,
  useFormContext,
} from './form-context'
import type { FormContextValue, FormErrors, FormValidationMode } from './form-context'

describe('form-context', () => {
  it('returns default fallback context outside a provider', () => {
    let captured: FormContextValue | undefined

    function Consumer() {
      captured = useFormContext()
      return <div data-testid="mode">{captured.validationMode()}</div>
    }

    render(() => <Consumer />)

    expect(captured).toBe(DEFAULT_FORM_CONTEXT)
    expect(captured!.errors()).toEqual({})
    expect(captured!.validationMode()).toBe('onSubmit')
    expect(captured!.submitAttempted()).toBe(false)
    expect(captured!.submitCountRef.current).toBe(0)
    expect(captured!.elementRef.current).toBeNull()
    expect(captured!.formRef.current.fields.size).toBe(0)
    expect(() => captured!.clearErrors('email')).not.toThrow()
  })

  it('propagates errors, clearErrors, validationMode, and submitAttempted reactively', () => {
    expect(FormContext).toBe(FormContextProvider)

    const [errors, setErrors] = createSignal<FormErrors>({
      email: 'Invalid email',
      password: ['Too short', 'Needs number'],
    })
    const [validationMode, setValidationMode] = createSignal<FormValidationMode>('onSubmit')
    const [submitAttempted, setSubmitAttempted] = createSignal(false)
    const submitCountRef = { current: 0 }
    const elementRef: { current: HTMLFormElement | null } = { current: null }
    const formRef = { current: { fields: new Map() } }

    const clearErrors = (name: string | undefined) => {
      if (!name) {
        setErrors({})
        return
      }
      setErrors((prev) => {
        if (!(name in prev)) {
          return prev
        }
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    const contextValue: FormContextValue = {
      errors,
      clearErrors,
      elementRef,
      formRef,
      validationMode,
      submitAttempted,
      submitCountRef,
    }

    function Consumer() {
      const ctx = useFormContext()
      return (
        <div
          data-testid="form-consumer"
          data-email-error={String(ctx.errors().email ?? '')}
          data-mode={ctx.validationMode()}
          data-submitted={String(ctx.submitAttempted())}
        />
      )
    }

    render(() => (
      <FormContextProvider value={contextValue}>
        <Consumer />
      </FormContextProvider>
    ))

    const el = screen.getByTestId('form-consumer')
    expect(el.getAttribute('data-email-error')).toBe('Invalid email')
    expect(el.getAttribute('data-mode')).toBe('onSubmit')
    expect(el.getAttribute('data-submitted')).toBe('false')

    clearErrors('email')
    setValidationMode('onBlur')
    submitCountRef.current += 1
    setSubmitAttempted(true)
    flush()

    expect(el.getAttribute('data-email-error')).toBe('')
    expect(errors()).toEqual({ password: ['Too short', 'Needs number'] })
    expect(el.getAttribute('data-mode')).toBe('onBlur')
    expect(el.getAttribute('data-submitted')).toBe('true')
    expect(submitCountRef.current).toBe(1)

    clearErrors(undefined)
    flush()
    expect(errors()).toEqual({})
  })

  it('registers and unregisters fields in formRef.current.fields', () => {
    const formRef = { current: { fields: new Map() } }
    const contextValue: FormContextValue = {
      ...DEFAULT_FORM_CONTEXT,
      formRef,
      elementRef: { current: null },
      submitCountRef: { current: 0 },
    }
    const validate = vi.fn<(...args: Array<any>) => any>()

    function FieldRegistrar() {
      const ctx = useFormContext()
      ctx.formRef.current.fields.set('field-1', {
        name: 'username',
        validate,
        validityData: DEFAULT_FIELD_VALIDITY_DATA,
        controlRef: { current: null },
        getValue: () => 'alice',
      })
      return null
    }

    render(() => (
      <FormContext value={contextValue}>
        <FieldRegistrar />
      </FormContext>
    ))

    const entry = formRef.current.fields.get('field-1')
    expect(entry).toBeDefined()
    expect(entry?.name).toBe('username')
    expect(entry?.getValue()).toBe('alice')

    entry?.validate()
    expect(validate).toHaveBeenCalledTimes(1)

    formRef.current.fields.delete('field-1')
    expect(formRef.current.fields.size).toBe(0)
  })
})
