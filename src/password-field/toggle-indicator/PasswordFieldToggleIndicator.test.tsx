import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { PasswordField, PasswordFieldToggleIndicatorDataAttributes } from '../index'

describe('<PasswordField.ToggleIndicator />', () => {
  it('renders an aria-hidden span reflecting revealed state when match is omitted', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input />
        <PasswordField.Toggle aria-label="Show password">
          <PasswordField.ToggleIndicator data-testid="indicator">Eye</PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(indicator.tagName).toBe('SPAN')
    expect(indicator.getAttribute('aria-hidden')).toBe('true')
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed)).toBe(false)

    fireEvent.click(toggle)
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed)).toBe(true)
  })

  it('conditionally mounts based on match="on" and match="off"', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input />
        <PasswordField.Toggle aria-label="Show password">
          <PasswordField.ToggleIndicator match="off" data-testid="off-icon">
            Hidden
          </PasswordField.ToggleIndicator>
          <PasswordField.ToggleIndicator match="on" data-testid="on-icon">
            Shown
          </PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(screen.queryByTestId('off-icon')).not.toBeNull()
    expect(screen.queryByTestId('on-icon')).toBeNull()

    fireEvent.click(toggle)
    expect(screen.queryByTestId('off-icon')).toBeNull()
    expect(screen.queryByTestId('on-icon')).not.toBeNull()
    expect(
      screen
        .getByTestId('on-icon')
        .hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed),
    ).toBe(true)
  })

  it('inherits disabled from Toggle and Root', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Input />
        <PasswordField.Toggle disabled aria-label="Show password">
          <PasswordField.ToggleIndicator data-testid="indicator">Eye</PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    expect(
      screen
        .getByTestId('indicator')
        .hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled),
    ).toBe(true)
  })

  it('supports function class, style, ref, and render prop', () => {
    let capturedRef: HTMLSpanElement | undefined

    render(() => (
      <PasswordField.Root defaultRevealed>
        <PasswordField.ToggleIndicator
          data-testid="indicator"
          ref={(el) => {
            capturedRef = el
          }}
          class={(s) => (s.revealed ? 'on-class' : 'off-class')}
          style={(s) => ({ opacity: s.revealed ? 1 : 0 })}
          render={(p, s) => <i {...(p as Record<string, unknown>)} data-rev={String(s.revealed)} />}
        />
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('I')
    expect(indicator.classList.contains('on-class')).toBe(true)
    expect(indicator.getAttribute('data-rev')).toBe('true')
    expect(capturedRef).toBe(indicator)
  })
})
