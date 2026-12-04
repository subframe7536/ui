import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.Input />', () => {
  it('sets default attributes and aria-roledescription', () => {
    render(() => (
      <NumberField.Root defaultValue={42}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.getAttribute('type')).toBe('text')
    expect(input.getAttribute('autocomplete')).toBe('off')
    expect(input.getAttribute('autocorrect')).toBe('off')
    expect(input.getAttribute('spellcheck')).toBe('false')
    expect(input.getAttribute('aria-roledescription')).toBe('Number field')
    expect(input.value).toBe('42')
  })

  it('handles keyboard ArrowUp, ArrowDown, Home, and End', () => {
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NumberField.Root defaultValue={5} min={0} max={10} onValueCommitted={onValueCommitted}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.value).toBe('6')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.value).toBe('5')

    fireEvent.keyDown(input, { key: 'Home' })
    expect(input.value).toBe('0')

    fireEvent.keyDown(input, { key: 'End' })
    expect(input.value).toBe('10')

    expect(onValueCommitted).toHaveBeenCalledTimes(4)
  })

  it('rejects non-numeric characters and formats/commits on blur', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root
        defaultValue={10}
        min={0}
        max={100}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement

    // Invalid character is rejected
    fireEvent.input(input, { target: { value: 'abc' } })
    expect(input.value).toBe('10')

    // Valid input updates value
    fireEvent.input(input, { target: { value: '150' } })
    expect(onValueChange).toHaveBeenCalledWith(
      100,
      expect.objectContaining({ reason: 'input-change' }),
    )

    // Blur normalizes text to clamped value and commits
    fireEvent.blur(input)
    expect(input.value).toBe('100')
    expect(onValueCommitted).toHaveBeenCalledWith(
      100,
      expect.objectContaining({ reason: 'input-blur' }),
    )
  })

  it('clears value to null when emptied', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root
        defaultValue={5}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox')
    fireEvent.input(input, { target: { value: '' } })
    expect(onValueChange).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: 'input-clear' }),
    )

    fireEvent.blur(input)
    expect(onValueCommitted).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: 'input-clear' }),
    )
  })

  it('splices pasted numeric text at the caret position', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NumberField.Root defaultValue={12} onValueChange={onValueChange}>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    input.setSelectionRange(2, 2)

    fireEvent.paste(input, {
      clipboardData: {
        getData: () => '3',
      },
    })

    expect(input.value).toBe('123')
    expect(onValueChange).toHaveBeenCalledWith(
      123,
      expect.objectContaining({ reason: 'input-paste' }),
    )
  })
})
