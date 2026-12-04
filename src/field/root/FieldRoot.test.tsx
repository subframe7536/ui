import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Form } from '../../form'
import { DEFAULT_VALIDITY_STATE } from '../../internals/field-root-context'
import { Field } from '../index'
import type { FieldRootActions } from '../index'
import { getCombinedFieldValidityData } from '../utils/getCombinedFieldValidityData'

describe('<Field.Root />', () => {
  it('propagates disabled, name, invalid, and class state', () => {
    const [invalid, setInvalid] = createSignal(false)

    render(() => (
      <Field.Root
        data-testid="root"
        name="email"
        disabled
        invalid={invalid()}
        class={(s) => (s.disabled ? 'dis' : '')}
      >
        <Field.Label>Email</Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const root = screen.getByTestId('root')
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(root.hasAttribute('data-disabled')).toBe(true)
    expect(root.className).toBe('dis')
    expect(input.disabled).toBe(true)
    expect(input.name).toBe('email')

    setInvalid(true)
    flush()
    expect(root.hasAttribute('data-invalid')).toBe(true)
  })

  it('supports debounced onChange validation, actionsRef.validate, and Form integration', async () => {
    vi.useFakeTimers()
    const actionsRef: { current: FieldRootActions | null } = { current: null }
    const validate = vi.fn<(...args: Array<any>) => any>((v: unknown) =>
      v === 'bad' ? 'Invalid' : null,
    )
    const onFormSubmit = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Form data-testid="form" onFormSubmit={onFormSubmit}>
        <Field.Root
          data-testid="root"
          name="username"
          validationMode="onChange"
          validationDebounceTime={100}
          validate={validate}
          actionsRef={actionsRef}
        >
          <Field.Label>Username</Field.Label>
          <Field.Control />
          <Field.Description>Pick a handle</Field.Description>
          <Field.Error />
          <Field.Validity>
            {(v) => <span data-testid="validity">{String(v.validity.valid)}</span>}
          </Field.Validity>
        </Field.Root>
      </Form>
    ))

    const root = screen.getByTestId('root')
    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.input(input, { target: { value: 'bad' } })
    expect(validate).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(100)
    flush()
    expect(root.hasAttribute('data-invalid')).toBe(true)
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Invalid')).toBeTruthy()
    expect(screen.getByTestId('validity').textContent).toBe('false')

    input.value = 'ok'
    actionsRef.current?.validate()
    await Promise.resolve()
    flush()
    expect(root.hasAttribute('data-valid')).toBe(true)
    expect(screen.getByTestId('validity').textContent).toBe('true')
    vi.useRealTimers()

    const base = {
      state: { ...DEFAULT_VALIDITY_STATE, valid: true },
      error: '',
      errors: [],
      value: 'ok',
      initialValue: '',
    }
    expect(getCombinedFieldValidityData(base, true).state.valid).toBe(false)
    expect(getCombinedFieldValidityData(base, false).state.valid).toBe(true)
  })
})
