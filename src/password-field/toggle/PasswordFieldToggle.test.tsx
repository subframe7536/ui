import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { PasswordField, PasswordFieldToggleDataAttributes } from '../index'

describe('<PasswordField.Toggle />', () => {
  it('renders a button with type="button", aria-pressed, and aria-controls', () => {
    render(() => (
      <PasswordField.Root id="pw-input">
        <PasswordField.Input />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const toggle = screen.getByRole('button', { name: 'Show password' }) as HTMLButtonElement
    expect(toggle.type).toBe('button')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
    expect(toggle.getAttribute('aria-controls')).toBe('pw-input')
    expect(toggle.hasAttribute(PasswordFieldToggleDataAttributes.revealed)).toBe(false)

    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    expect(toggle.hasAttribute(PasswordFieldToggleDataAttributes.revealed)).toBe(true)
  })

  it('prevents mousedown default when input is focused to keep focus on the input', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    // When input is NOT focused, mousedown is not prevented
    expect(fireEvent.mouseDown(toggle, { button: 0 })).toBe(true)

    // When input IS focused, primary mousedown IS prevented
    input.focus()
    flush()
    expect(fireEvent.mouseDown(toggle, { button: 0 })).toBe(false)
    expect(document.activeElement).toBe(input)
  })

  it('supports disabled on Toggle independently of input', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle disabled aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' }) as HTMLButtonElement

    expect(input.disabled).toBe(false)
    expect(toggle.disabled).toBe(true)
    expect(toggle.hasAttribute(PasswordFieldToggleDataAttributes.disabled)).toBe(true)

    fireEvent.click(toggle)
    expect(input.type).toBe('password')
  })

  it('supports non-native button rendering with role="button" and keyboard activation', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input data-testid="input" />
        <PasswordField.Toggle render="span" nativeButton={false} aria-label="Show password" />
      </PasswordField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(toggle.tagName).toBe('SPAN')
    expect(toggle.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(toggle, { key: 'Enter' })
    expect(input.type).toBe('text')

    fireEvent.keyUp(toggle, { key: ' ' })
    expect(input.type).toBe('password')
  })
})
