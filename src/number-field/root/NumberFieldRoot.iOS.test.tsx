import { render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Root /> iOS inputMode', () => {
  const originalUserAgent = navigator.userAgent

  afterEach(() => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: originalUserAgent,
    })
  })

  it('sets inputMode="decimal" on iOS when min >= 0', () => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    })

    render(() => (
      <NumberField.Root min={0}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('decimal')
  })

  it('sets inputMode="text" on iOS when negative numbers are allowed', () => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    })

    render(() => (
      <NumberField.Root min={-10}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('text')
  })
})
