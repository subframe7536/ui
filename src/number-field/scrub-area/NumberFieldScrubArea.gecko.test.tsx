import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.ScrubArea /> Gecko pointer lock delay', () => {
  const originalUserAgent = navigator.userAgent

  afterEach(() => {
    vi.useRealTimers()
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: originalUserAgent,
    })
  })

  it('delays pointer lock release by 20ms on Gecko engines', () => {
    vi.useFakeTimers()
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0',
    })

    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root defaultValue={5} onValueCommitted={onValueCommitted}>
        <NumberField.ScrubArea data-testid="scrub">
          <span>Label</span>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const scrub = screen.getByTestId('scrub')
    fireEvent.pointerDown(scrub, { button: 0, pointerType: 'mouse' })
    expect(scrub.getAttribute('data-scrubbing')).toBe('')

    fireEvent.pointerUp(window, { button: 0, pointerType: 'mouse' })
    // Not yet released before 20ms
    expect(onValueCommitted).not.toHaveBeenCalled()

    vi.advanceTimersByTime(20)
    flush()
    expect(onValueCommitted).toHaveBeenCalledTimes(1)
    expect(scrub.hasAttribute('data-scrubbing')).toBe(false)
  })
})
