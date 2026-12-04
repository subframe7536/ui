import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'
import { CHANGE_VALUE_TICK_DELAY, START_AUTO_CHANGE_DELAY } from '../utils/constants'

describe('useNumberFieldStepperButton', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('auto-repeats stepping while pointer is held down and commits on pointerup', () => {
    vi.useFakeTimers()
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root
        defaultValue={0}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Root>
    ))

    const inc = screen.getByRole('button', { name: 'Increase' })
    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.pointerDown(inc, { button: 0, pointerType: 'mouse' })
    expect(input.value).toBe('1')
    expect(onValueCommitted).not.toHaveBeenCalled()

    vi.advanceTimersByTime(START_AUTO_CHANGE_DELAY)
    flush()
    expect(input.value).toBe('2')

    vi.advanceTimersByTime(CHANGE_VALUE_TICK_DELAY * 2)
    flush()
    expect(input.value).toBe('4')

    fireEvent.pointerUp(window, { button: 0, pointerType: 'mouse' })
    expect(onValueCommitted).toHaveBeenCalledTimes(1)
    expect(onValueCommitted).toHaveBeenCalledWith(
      4,
      expect.objectContaining({ reason: 'increment-press' }),
    )

    // Subsequent click from the same pointer press is skipped.
    fireEvent.click(inc)
    expect(input.value).toBe('4')
  })

  it('respects shiftKey and altKey modifiers on click', () => {
    render(() => (
      <NumberField.Root defaultValue={10} step={1} smallStep={0.5} largeStep={5}>
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
        <NumberField.Decrement>-</NumberField.Decrement>
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }), { shiftKey: true })
    expect(input.value).toBe('15')

    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }), { altKey: true })
    expect(input.value).toBe('14.5')
  })
})
