import { render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Root /> iOS', () => {
  const originalUserAgent = navigator.userAgent

  afterEach(() => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: originalUserAgent,
    })
  })

  it('uses the decimal keyboard when negative values are impossible', () => {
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

  it('uses the text keyboard when negative values are allowed', () => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    })

    render(() => (
      <NumberField.Root min={-5}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('text')
  })

  it('uses the text keyboard when no minimum is set', () => {
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    })

    render(() => (
      <NumberField.Root>
        <NumberField.Input />
      </NumberField.Root>
    ))

    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('text')
  })
})
