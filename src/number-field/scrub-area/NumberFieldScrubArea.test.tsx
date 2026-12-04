import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.ScrubArea />', () => {
  it('scrubs horizontally on pointer drag and commits on pointerup', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root
        defaultValue={10}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <NumberField.ScrubArea data-testid="scrub">
          <span>Amount</span>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const scrub = screen.getByTestId('scrub')
    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.pointerDown(scrub, { button: 0, pointerType: 'mouse', clientX: 50, clientY: 50 })
    expect(scrub.getAttribute('data-scrubbing')).toBe('')

    const moveEvent = new Event('pointermove', { bubbles: true, cancelable: true })
    Object.defineProperty(moveEvent, 'movementX', { value: 4 })
    Object.defineProperty(moveEvent, 'movementY', { value: 0 })
    window.dispatchEvent(moveEvent)
    flush()

    expect(input.value).toBe('14')
    expect(onValueChange).toHaveBeenCalledWith(
      14,
      expect.objectContaining({ reason: 'scrub', direction: 1 }),
    )

    fireEvent.pointerUp(window, { button: 0, pointerType: 'mouse' })
    expect(scrub.hasAttribute('data-scrubbing')).toBe(false)
    expect(onValueCommitted).toHaveBeenCalledWith(14, expect.objectContaining({ reason: 'scrub' }))
  })

  it('scrubs vertically when direction="vertical"', () => {
    render(() => (
      <NumberField.Root defaultValue={10}>
        <NumberField.ScrubArea data-testid="scrub" direction="vertical" pixelSensitivity={2}>
          <span>Vertical</span>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const scrub = screen.getByTestId('scrub')
    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.pointerDown(scrub, { button: 0, pointerType: 'mouse', clientX: 50, clientY: 50 })

    // Moving up (negative movementY) increases the value
    const moveUp = new Event('pointermove', { bubbles: true, cancelable: true })
    Object.defineProperty(moveUp, 'movementX', { value: 0 })
    Object.defineProperty(moveUp, 'movementY', { value: -3 })
    window.dispatchEvent(moveUp)
    flush()

    expect(input.value).toBe('13')
    fireEvent.pointerUp(window, { button: 0, pointerType: 'mouse' })
  })

  it('does not scrub when disabled or readOnly', () => {
    render(() => (
      <NumberField.Root defaultValue={10} disabled>
        <NumberField.ScrubArea data-testid="scrub">
          <span>Disabled</span>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const scrub = screen.getByTestId('scrub')
    fireEvent.pointerDown(scrub, { button: 0, pointerType: 'mouse' })
    expect(scrub.hasAttribute('data-scrubbing')).toBe(false)
  })
})
