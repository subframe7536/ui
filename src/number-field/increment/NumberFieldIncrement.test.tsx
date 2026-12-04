import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Increment />', () => {
  it('increments the value on click and sets ARIA attributes', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NumberField.Root id="qty" defaultValue={5} onValueChange={onValueChange}>
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Increase' }) as HTMLButtonElement
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.getAttribute('aria-controls')).toBe('qty')
    expect(button.getAttribute('tabindex')).toBe('-1')

    fireEvent.click(button)
    expect(input.value).toBe('6')
    expect(onValueChange).toHaveBeenCalledWith(
      6,
      expect.objectContaining({ reason: 'increment-press', direction: 1 }),
    )
  })

  it('disables when value reaches max', () => {
    render(() => (
      <NumberField.Root defaultValue={10} max={10}>
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Increase' }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    expect(button.getAttribute('data-disabled')).toBe('')
  })

  it('does not change value when readOnly', () => {
    render(() => (
      <NumberField.Root defaultValue={5} readOnly>
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Increase' })
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.getAttribute('data-readonly')).toBe('')
    fireEvent.click(button)
    expect(input.value).toBe('5')
  })

  it('supports nativeButton={false} with custom render element', () => {
    render(() => (
      <NumberField.Root defaultValue={2}>
        <NumberField.Input />
        <NumberField.Increment render="span" nativeButton={false}>
          +
        </NumberField.Increment>
      </NumberField.Root>
    ))

    const button = screen.getByRole('button', { name: 'Increase' })
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(button.tagName).toBe('SPAN')
    fireEvent.click(button)
    expect(input.value).toBe('3')
  })
})
