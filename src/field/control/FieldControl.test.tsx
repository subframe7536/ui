import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field, FieldControlDataAttributes } from '../index'

describe('<Field.Control />', () => {
  it('renders an input element, associates with Field.Label, and forwards ref', () => {
    let capturedRef: HTMLInputElement | undefined

    render(() => (
      <Field.Root name="username">
        <Field.Label data-testid="label">Username</Field.Label>
        <Field.Control
          ref={(el) => {
            capturedRef = el
          }}
        />
      </Field.Root>
    ))

    const control = screen.getByRole('textbox') as HTMLInputElement
    expect(control.tagName).toBe('INPUT')
    expect(capturedRef).toBe(control)
    expect(control.name).toBe('username')
    expect(screen.getByTestId('label').getAttribute('for')).toBe(control.id)
  })

  it('tracks filled, dirty, touched, and focused data attributes for uncontrolled input', () => {
    render(() => (
      <Field.Root data-testid="root">
        <Field.Control defaultValue="" />
      </Field.Root>
    ))

    const root = screen.getByTestId('root')
    const control = screen.getByRole('textbox')

    expect(root.hasAttribute('data-filled')).toBe(false)
    expect(root.hasAttribute('data-dirty')).toBe(false)
    expect(control.hasAttribute(FieldControlDataAttributes.focused)).toBe(false)

    fireEvent.focus(control)
    expect(root.hasAttribute('data-focused')).toBe(true)
    expect(control.hasAttribute(FieldControlDataAttributes.focused)).toBe(true)

    fireEvent.input(control, { target: { value: 'hello' } })
    expect(root.hasAttribute('data-filled')).toBe(true)
    expect(root.hasAttribute('data-dirty')).toBe(true)
    expect(control.hasAttribute(FieldControlDataAttributes.filled)).toBe(true)
    expect(control.hasAttribute(FieldControlDataAttributes.dirty)).toBe(true)

    fireEvent.blur(control)
    expect(root.hasAttribute('data-focused')).toBe(false)
    expect(root.hasAttribute('data-touched')).toBe(true)
    expect(control.hasAttribute(FieldControlDataAttributes.touched)).toBe(true)
  })

  it('sets filled state on mount when prefilled and clears dirty when returning to initial value', () => {
    function App() {
      const [value, setValue] = createSignal('5')
      return (
        <Field.Root data-testid="root">
          <Field.Control value={value()} onValueChange={setValue} />
        </Field.Root>
      )
    }

    render(() => <App />)

    const root = screen.getByTestId('root')
    const control = screen.getByRole('textbox')

    expect(root.hasAttribute('data-filled')).toBe(true)
    expect(root.hasAttribute('data-dirty')).toBe(false)

    fireEvent.input(control, { target: { value: '56' } })
    expect(root.hasAttribute('data-dirty')).toBe(true)

    fireEvent.input(control, { target: { value: '5' } })
    expect(root.hasAttribute('data-dirty')).toBe(false)
  })

  it('validates once on user change and skips validation when change is canceled', () => {
    const validate = vi.fn<(...args: Array<any>) => any>((_value: unknown) => null)

    render(() => (
      <Field.Root validationMode="onChange" validate={validate}>
        <Field.Control />
      </Field.Root>
    ))

    fireEvent.input(screen.getByRole('textbox'), { target: { value: 'a' } })
    expect(validate).toHaveBeenCalledTimes(1)
    expect(validate.mock.lastCall?.[0]).toBe('a')

    const canceledValidate = vi.fn<(...args: Array<any>) => any>((_value: unknown) => null)
    render(() => (
      <Field.Root validationMode="onChange" validate={canceledValidate}>
        <Field.Control
          data-testid="canceled"
          onValueChange={(_, details) => {
            details.cancel()
          }}
        />
      </Field.Root>
    ))

    fireEvent.input(screen.getByTestId('canceled'), { target: { value: 'x' } })
    expect(canceledValidate).not.toHaveBeenCalled()
  })

  it('shows required error when a prefilled value is cleared in onChange mode', () => {
    render(() => (
      <Field.Root validationMode="onChange">
        <Field.Control data-testid="control" defaultValue="value" required />
        <Field.Error match="valueMissing">Required</Field.Error>
      </Field.Root>
    ))

    const control = screen.getByTestId('control')
    fireEvent.input(control, { target: { value: '' } })

    expect(control.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Required')).toBeTruthy()
  })

  it('removes data-focused when control or field root becomes disabled or unmounts', () => {
    const [disabled, setDisabled] = createSignal(false)
    const [mounted, setMounted] = createSignal(true)

    render(() => (
      <Field.Root data-testid="root" disabled={disabled()}>
        <Field.Label data-testid="label">Name</Field.Label>
        <Show when={mounted()}>
          <Field.Control data-testid="control" />
        </Show>
      </Field.Root>
    ))

    const root = screen.getByTestId('root')
    const control = screen.getByTestId('control')

    fireEvent.focus(control)
    expect(root.hasAttribute('data-focused')).toBe(true)
    expect(control.hasAttribute('data-focused')).toBe(true)

    setDisabled(true)
    flush()
    expect(root.hasAttribute('data-focused')).toBe(false)
    expect(control.hasAttribute('data-focused')).toBe(false)
    expect(screen.getByTestId('label').hasAttribute('data-focused')).toBe(false)

    setDisabled(false)
    flush()
    fireEvent.focus(control)
    expect(root.hasAttribute('data-focused')).toBe(true)

    setMounted(false)
    flush()
    expect(root.hasAttribute('data-focused')).toBe(false)
  })

  it('supports string and function render props with reactive class, style, and data attributes', () => {
    render(() => (
      <Field.Root>
        <Field.Control render="textarea" data-testid="tag-control" />
        <Field.Control
          defaultValue=""
          class={(state) => (state.filled ? 'ctrl-filled' : 'ctrl-empty')}
          style={(state) => ({ 'border-width': state.filled ? '2px' : '1px' })}
          render={(props, state) => (
            <input {...props} data-testid="fn-control" data-initial-filled={String(state.filled)} />
          )}
        />
      </Field.Root>
    ))

    expect(screen.getByTestId('tag-control').tagName).toBe('TEXTAREA')

    const fnControl = screen.getByTestId('fn-control')
    expect(fnControl.className).toBe('ctrl-empty')
    expect(fnControl.style.borderWidth).toBe('1px')
    expect(fnControl.getAttribute('data-initial-filled')).toBe('false')
    expect(fnControl.hasAttribute(FieldControlDataAttributes.filled)).toBe(false)

    fireEvent.input(fnControl, { target: { value: 'abc' } })
    expect(fnControl.className).toBe('ctrl-filled')
    expect(fnControl.style.borderWidth).toBe('2px')
    expect(fnControl.hasAttribute(FieldControlDataAttributes.filled)).toBe(true)
  })
})
