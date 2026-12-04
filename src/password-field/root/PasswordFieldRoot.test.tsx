import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Fieldset } from '../../fieldset'
import { Form } from '../../form'
import { REASONS } from '../../internals/reasons'
import { PasswordField, PasswordFieldPreview } from '../index'

describe('<PasswordField.Root />', () => {
  it('exports both PasswordField and PasswordFieldPreview namespaces', () => {
    expect(PasswordField.Root).toBe(PasswordFieldPreview.Root)
    expect(PasswordField.Input).toBe(PasswordFieldPreview.Input)
    expect(PasswordField.Toggle).toBe(PasswordFieldPreview.Toggle)
    expect(PasswordField.Group).toBe(PasswordFieldPreview.Group)
    expect(PasswordField.ToggleIndicator).toBe(PasswordFieldPreview.ToggleIndicator)
  })

  it('manages uncontrolled visibility toggling with defaultRevealed', () => {
    const onRevealedChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <PasswordField.Root defaultRevealed={false} onRevealedChange={onRevealedChange}>
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(input.type).toBe('password')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(toggle)
    expect(input.type).toBe('text')
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    expect(onRevealedChange).toHaveBeenCalledTimes(1)
    expect(onRevealedChange.mock.calls[0]![0]).toBe(true)
    expect(onRevealedChange.mock.calls[0]![1].reason).toBe(REASONS.none)
    expect(onRevealedChange.mock.calls[0]![1].trigger).toBe(toggle)

    fireEvent.click(toggle)
    expect(input.type).toBe('password')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
  })

  it('supports controlled revealed and cancellation via eventDetails.cancel()', () => {
    const [revealed, setRevealed] = createSignal(false)
    let shouldCancel = true

    render(() => (
      <PasswordField.Root
        revealed={revealed()}
        onRevealedChange={(next, details) => {
          if (shouldCancel) {
            details.cancel()
            return
          }
          setRevealed(next)
        }}
      >
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    fireEvent.click(toggle)
    expect(input.type).toBe('password')

    shouldCancel = false
    fireEvent.click(toggle)
    expect(input.type).toBe('text')
  })

  it('hides the password on form submit and restores initial visibility on form reset', () => {
    const onRevealedChange = vi.fn<(...args: Array<any>) => any>()
    const onSubmit = vi.fn<(...args: Array<any>) => any>((e: SubmitEvent) => e.preventDefault())

    render(() => (
      <form data-testid="form" onSubmit={onSubmit}>
        <PasswordField.Root defaultRevealed={false} onRevealedChange={onRevealedChange}>
          <PasswordField.Input data-testid="input" />
          <PasswordField.Toggle aria-label="Show password" />
        </PasswordField.Root>
      </form>
    ))
    flush()

    const form = screen.getByTestId('form') as HTMLFormElement
    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    // Reveal then submit -> hides with 'form-submit'
    fireEvent.click(toggle)
    expect(input.type).toBe('text')

    fireEvent.submit(form)
    expect(input.type).toBe('password')
    expect(onRevealedChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'form-submit' }),
    )

    // Reveal again then reset -> restores initial (false) with 'form-reset'
    fireEvent.click(toggle)
    expect(input.type).toBe('text')

    form.reset()
    flush()
    expect(input.type).toBe('password')
    expect(onRevealedChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'form-reset' }),
    )
  })

  it('always reports submit and reset in controlled mode even when visibility already matches', () => {
    const onRevealedChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <form data-testid="form" onSubmit={(e) => e.preventDefault()}>
        <PasswordField.Root revealed={false} onRevealedChange={onRevealedChange}>
          <PasswordField.Input data-testid="input" />
          <PasswordField.Toggle aria-label="Show password" />
        </PasswordField.Root>
      </form>
    ))
    flush()

    const form = screen.getByTestId('form') as HTMLFormElement
    fireEvent.submit(form)
    expect(onRevealedChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'form-submit' }),
    )

    form.reset()
    flush()
    expect(onRevealedChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'form-reset' }),
    )
  })

  it('propagates disabled from Root, Field.Root, and Fieldset.Root to input and toggle', () => {
    const { unmount } = render(() => (
      <Fieldset.Root disabled>
        <PasswordField.Root>
          <PasswordField.Input data-testid="input" />
          <PasswordField.Toggle aria-label="Show password" />
        </PasswordField.Root>
      </Fieldset.Root>
    ))
    flush()

    expect((screen.getByTestId('input') as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(true)
    unmount()

    render(() => (
      <Form>
        <Field.Root name="pw" disabled>
          <PasswordField.Root>
            <PasswordField.Input data-testid="input" />
            <PasswordField.Toggle aria-label="Show password" />
          </PasswordField.Root>
        </Field.Root>
      </Form>
    ))
    flush()

    expect((screen.getByTestId('input') as HTMLInputElement).disabled).toBe(true)
    expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(true)
  })

  it('wires input id to toggle aria-controls from Root id or generated id', () => {
    render(() => (
      <PasswordField.Root id="secret-pw">
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(input.id).toBe('secret-pw')
    expect(toggle.getAttribute('aria-controls')).toBe('secret-pw')
  })
})
