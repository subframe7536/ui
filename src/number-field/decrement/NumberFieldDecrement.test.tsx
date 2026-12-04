import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Decrement />', () => {
  it('decrements the value on click and sets ARIA attributes', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NumberField.Root id="qty" defaultValue={5} onValueChange={onValueChange}>
        <NumberField.Decrement>-</NumberField.Decrement>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Decrease' }) as HTMLButtonElement
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.getAttribute('aria-controls')).toBe('qty')
    expect(button.getAttribute('tabindex')).toBe('-1')

    fireEvent.click(button)
    expect(input.value).toBe('4')
    expect(onValueChange).toHaveBeenCalledWith(
      4,
      expect.objectContaining({ reason: 'decrement-press', direction: -1 }),
    )
  })

  it('disables when value reaches min', () => {
    render(() => (
      <NumberField.Root defaultValue={0} min={0}>
        <NumberField.Decrement>-</NumberField.Decrement>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Decrease' }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    expect(button.getAttribute('data-disabled')).toBe('')
  })

  it('does not change value when readOnly', () => {
    render(() => (
      <NumberField.Root defaultValue={5} readOnly>
        <NumberField.Decrement>-</NumberField.Decrement>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Decrease' })
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.getAttribute('data-readonly')).toBe('')
    fireEvent.click(button)
    expect(input.value).toBe('5')
  })

  it('supports nativeButton={false} with custom render element', () => {
    render(() => (
      <NumberField.Root defaultValue={2}>
        <NumberField.Decrement render="span" nativeButton={false}>
          -
        </NumberField.Decrement>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Decrease' })
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.tagName).toBe('SPAN')
    fireEvent.click(button)
    expect(input.value).toBe('1')
  })
})
