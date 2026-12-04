import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Field } from '../../field'

import { PasswordField, PasswordFieldGroupDataAttributes } from '../index'

describe('<PasswordField.Group />', () => {
  it('renders a div reflecting revealed, disabled, and Field state attributes', () => {
    render(() => (
      <Field.Root name="password">
        <PasswordField.Root>
          <PasswordField.Group data-testid="group">
            <PasswordField.Input data-testid="input" />
            <PasswordField.Toggle aria-label="Show password" />
          </PasswordField.Group>
        </PasswordField.Root>
      </Field.Root>
    ))
    flush()

    const group = screen.getByTestId('group')
    const input = screen.getByTestId('input') as HTMLInputElement
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(group.tagName).toBe('DIV')
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.revealed)).toBe(false)
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.filled)).toBe(false)

    fireEvent.click(toggle)
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.revealed)).toBe(true)

    input.focus()
    flush()
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.focused)).toBe(true)

    fireEvent.input(input, { target: { value: 's3cr3t' } })
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.filled)).toBe(true)
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.dirty)).toBe(true)

    input.blur()
    flush()
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.touched)).toBe(true)
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.focused)).toBe(false)
  })

  it('supports disabled attribute, function class/style, ref, and render prop', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <PasswordField.Root disabled defaultRevealed>
        <PasswordField.Group
          data-testid="group"
          ref={(el) => {
            capturedRef = el
          }}
          class={(s) => (s.revealed && s.disabled ? 'revealed-disabled' : '')}
          style={(s) => ({ opacity: s.disabled ? 0.5 : 1 })}
          render={(p, s) => (
            <section {...(p as Record<string, unknown>)} data-is-rev={String(s.revealed)} />
          )}
        >
          <PasswordField.Input />
        </PasswordField.Group>
      </PasswordField.Root>
    ))
    flush()

    const group = screen.getByTestId('group')
    expect(group.tagName).toBe('SECTION')
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.disabled)).toBe(true)
    expect(group.hasAttribute(PasswordFieldGroupDataAttributes.revealed)).toBe(true)
    expect(group.classList.contains('revealed-disabled')).toBe(true)
    expect(group.getAttribute('data-is-rev')).toBe('true')
    expect(capturedRef).toBe(group)
  })
})
