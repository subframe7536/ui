import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { PasswordField, PasswordFieldToggleIndicatorDataAttributes } from '../index'

describe('<PasswordField.ToggleIndicator />', () => {
  it('throws a descriptive error when rendered outside <PasswordField.Root>', () => {
    expect(() => render(() => <PasswordField.ToggleIndicator />)).toThrow(
      /PasswordFieldRootContext/,
    )
  })

  it('is hidden from assistive technology with aria-hidden="true"', () => {
    render(() => (
      <PasswordField.Root defaultRevealed>
        <PasswordField.ToggleIndicator data-testid="indicator" />
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('SPAN')
    expect(indicator.getAttribute('aria-hidden')).toBe('true')
  })

  it('stays mounted without match and reflects visibility through data-revealed', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Toggle aria-label="Show password" />
        <PasswordField.ToggleIndicator data-testid="indicator">Eye</PasswordField.ToggleIndicator>
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    const toggle = screen.getByRole('button', { name: 'Show password' })

    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed)).toBe(false)

    fireEvent.click(toggle)
    flush()
    expect(screen.getByTestId('indicator')).toBe(indicator)
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed)).toBe(true)

    fireEvent.click(toggle)
    flush()
    expect(screen.getByTestId('indicator')).toBe(indicator)
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed)).toBe(false)
  })

  it('reflects disabled state when its toggle is disabled', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Toggle disabled aria-label="Show password">
          <PasswordField.ToggleIndicator
            data-testid="indicator"
            class={(state) => (state.disabled ? 'disabled' : 'enabled')}
          />
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled)).toBe(true)
    expect(indicator.classList.contains('disabled')).toBe(true)
  })

  it('reflects disabled state when the root is disabled', () => {
    render(() => (
      <PasswordField.Root disabled>
        <PasswordField.Toggle aria-label="Show password">
          <PasswordField.ToggleIndicator
            data-testid="indicator"
            class={(state) => (state.disabled ? 'disabled' : 'enabled')}
          />
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled)).toBe(true)
    expect(indicator.classList.contains('disabled')).toBe(true)
  })

  it('reflects enabled state when neither root nor toggle is disabled', () => {
    render(() => (
      <PasswordField.Root>
        <PasswordField.Toggle aria-label="Show password">
          <PasswordField.ToggleIndicator
            data-testid="indicator"
            class={(state) => (state.disabled ? 'disabled' : 'enabled')}
          />
        </PasswordField.Toggle>
      </PasswordField.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled)).toBe(false)
    expect(indicator.classList.contains('enabled')).toBe(true)
  })

  it('follows the root disabled state outside a toggle', () => {
    const { unmount } = render(() => (
      <PasswordField.Root disabled>
        <PasswordField.ToggleIndicator data-testid="indicator" />
      </PasswordField.Root>
    ))
    flush()
    expect(
      screen
        .getByTestId('indicator')
        .hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled),
    ).toBe(true)
    unmount()

    render(() => (
      <PasswordField.Root>
        <PasswordField.ToggleIndicator data-testid="indicator" />
      </PasswordField.Root>
    ))
    flush()
    expect(
      screen
        .getByTestId('indicator')
        .hasAttribute(PasswordFieldToggleIndicatorDataAttributes.disabled),
    ).toBe(false)
  })

  describe('prop: match', () => {
    it('renders only while the password is revealed when match="on"', () => {
      render(() => (
        <PasswordField.Root>
          <PasswordField.Toggle aria-label="Show password" />
          <PasswordField.ToggleIndicator data-testid="indicator" match="on">
            Shown
          </PasswordField.ToggleIndicator>
        </PasswordField.Root>
      ))
      flush()

      const toggle = screen.getByRole('button', { name: 'Show password' })
      expect(screen.queryByTestId('indicator')).toBeNull()

      fireEvent.click(toggle)
      flush()
      expect(screen.queryByTestId('indicator')).not.toBeNull()
      expect(
        screen
          .getByTestId('indicator')
          .hasAttribute(PasswordFieldToggleIndicatorDataAttributes.revealed),
      ).toBe(true)

      fireEvent.click(toggle)
      flush()
      expect(screen.queryByTestId('indicator')).toBeNull()
    })

    it('renders only while the password is masked when match="off"', () => {
      render(() => (
        <PasswordField.Root>
          <PasswordField.Toggle aria-label="Show password" />
          <PasswordField.ToggleIndicator data-testid="indicator" match="off">
            Hidden
          </PasswordField.ToggleIndicator>
        </PasswordField.Root>
      ))
      flush()

      const toggle = screen.getByRole('button', { name: 'Show password' })
      expect(screen.queryByTestId('indicator')).not.toBeNull()

      fireEvent.click(toggle)
      flush()
      expect(screen.queryByTestId('indicator')).toBeNull()

      fireEvent.click(toggle)
      flush()
      expect(screen.queryByTestId('indicator')).not.toBeNull()
    })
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
    expect(indicator.style.opacity).toBe('1')
    expect(indicator.getAttribute('data-rev')).toBe('true')
    expect(capturedRef).toBe(indicator)
  })
})
