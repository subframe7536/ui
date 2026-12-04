import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { CSPProvider } from '../../csp-provider'
import { Field } from '../../field'
import { PasswordField, PasswordFieldInputDataAttributes } from '../index'

import { HIDE_NATIVE_REVEAL_CLASS_NAME } from './PasswordFieldInput'

describe('<PasswordField.Input />', () => {
  it('renders password defaults and switches type & autocomplete when revealed', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(input.type).toBe('password')
    expect(input.getAttribute('autocomplete')).toBe('current-password')
    expect(input.getAttribute('autocapitalize')).toBe('off')
    expect(input.getAttribute('autocorrect')).toBe('off')
    expect(input.getAttribute('spellcheck')).toBe('false')
    expect(input.classList.contains(HIDE_NATIVE_REVEAL_CLASS_NAME)).toBe(true)
    expect(input.hasAttribute(PasswordFieldInputDataAttributes.revealed)).toBe(false)

    fireEvent.click(toggle)
    expect(input.type).toBe('text')
    expect(input.getAttribute('autocomplete')).toBe('off')
    expect(input.hasAttribute(PasswordFieldInputDataAttributes.revealed)).toBe(true)

    fireEvent.click(toggle)
    expect(input.type).toBe('password')
    expect(input.getAttribute('autocomplete')).toBe('current-password')
    expect(input.hasAttribute(PasswordFieldInputDataAttributes.revealed)).toBe(false)
  })

  it('preserves custom autoComplete when hidden and switches to off when revealed', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input data-testid="input" autoComplete="new-password" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(input.getAttribute('autocomplete')).toBe('new-password')
    fireEvent.click(toggle)
    expect(input.getAttribute('autocomplete')).toBe('off')
    fireEvent.click(toggle)
    expect(input.getAttribute('autocomplete')).toBe('new-password')
  })

  it('respects CSPProvider nonce and disableStyleElements for native reveal suppression style', () => {
    const { container, unmount } = render(() => (
      <CSPProvider nonce="test-nonce-123">
        <PasswordField.Root>
          <PasswordField.Input data-testid="input" />
        </PasswordField.Root>
      </CSPProvider>
    ))
    flush()

    const styleEl = container.querySelector('style')
    expect(styleEl).not.toBeNull()
    expect(styleEl?.getAttribute('nonce')).toBe('test-nonce-123')
    expect(styleEl?.textContent).toContain('::-ms-reveal')
    unmount()

    const { container: disabledContainer } = render(() => (
      <CSPProvider disableStyleElements>
        <PasswordField.Root>
          <PasswordField.Input data-testid="input" />
        </PasswordField.Root>
      </CSPProvider>
    ))
    flush()

    expect(disabledContainer.querySelector('style')).toBeNull()
  })

  it('integrates with Field.Root and fires onValueChange', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Field.Root name="pass">
        <Field.Label>Password</Field.Label>
        <PasswordField.Root>
          <PasswordField.Input data-testid="input" onValueChange={onValueChange} />
        </PasswordField.Root>
      </Field.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const label = screen.getByText('Password')

    expect(input.getAttribute('aria-labelledby')).toBe(label.id)
    expect(input.name).toBe('pass')

    fireEvent.input(input, { target: { value: 'hunter2' } })
    expect(onValueChange).toHaveBeenCalledWith('hunter2', expect.anything())
    expect(input.hasAttribute(PasswordFieldInputDataAttributes.filled)).toBe(true)
    expect(input.hasAttribute(PasswordFieldInputDataAttributes.dirty)).toBe(true)
  })

  it('supports function class, style, ref, and render prop with revealed state', () => {
    let capturedRef: HTMLInputElement | undefined

    render(() => (
      <PasswordField.Root defaultRevealed>
        <PasswordField.Input
          data-testid="input"
          ref={(el) => {
            capturedRef = el
          }}
          class={(s) => (s.revealed ? 'is-revealed' : 'is-hidden')}
          style={(s) => ({ 'letter-spacing': s.revealed ? '0px' : '2px' })}
          render={(p, s) => (
            <input {...(p as Record<string, unknown>)} data-rev={String(s.revealed)} />
          )}
        />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    expect(input.type).toBe('text')
    expect(input.classList.contains('is-revealed')).toBe(true)
    expect(input.getAttribute('data-rev')).toBe('true')
    expect(capturedRef).toBe(input)
  })
})
