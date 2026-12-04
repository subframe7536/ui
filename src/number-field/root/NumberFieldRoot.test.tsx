import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { NumberField } from '../index'

describe('<NumberField.Root />', () => {
  it('renders uncontrolled defaultValue and updates via steppers and input', () => {
    render(() => (
      <NumberField.Root defaultValue={5}>
        <NumberField.Group>
          <NumberField.Decrement>-</NumberField.Decrement>
          <NumberField.Input />
          <NumberField.Increment>+</NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('5')

    fireEvent.click(screen.getByRole('button', { name: 'Increase' }))
    expect(input.value).toBe('6')

    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }))
    expect(input.value).toBe('5')
  })

  it('supports controlled value and cancelable onValueChange', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const [val, setVal] = createSignal<number | null>(10)

    render(() => (
      <NumberField.Root
        value={val()}
        onValueChange={(next, details) => {
          onValueChange(next, details)
          if (next === 11) {
            details.cancel()
            return
          }
          setVal(next)
        }}
      >
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
        <NumberField.Decrement>-</NumberField.Decrement>
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('10')

    // Canceled increment
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }))
    expect(input.value).toBe('10')
    expect(onValueChange).toHaveBeenCalledWith(11, expect.objectContaining({ isCanceled: true }))

    // Allowed decrement
    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }))
    expect(input.value).toBe('9')
  })

  it('formats with Intl.NumberFormat options and locale', () => {
    render(() => (
      <NumberField.Root
        defaultValue={1234.5}
        locale="de-DE"
        format={{ style: 'currency', currency: 'EUR' }}
      >
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toContain('1.234,50')
    expect(input.value).toContain('€')
  })

  it('supports step="any", smallStep, largeStep, and snapOnStep', () => {
    render(() => (
      <NumberField.Root defaultValue={2.3} step={1} smallStep={0.1} largeStep={10} snapOnStep>
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.value).toBe('3')

    fireEvent.keyDown(input, { key: 'ArrowUp', shiftKey: true })
    expect(input.value).toBe('10')

    fireEvent.keyDown(input, { key: 'ArrowUp', altKey: true })
    expect(input.value).toBe('10.1')
  })

  it('supports allowWheelScrub while focused', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <NumberField.Root
        defaultValue={5}
        allowWheelScrub
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <NumberField.Input />
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    input.focus()

    fireEvent.wheel(input, { deltaY: -100 })
    expect(input.value).toBe('6')
    expect(onValueChange).toHaveBeenCalledWith(
      6,
      expect.objectContaining({ reason: 'wheel', direction: 1 }),
    )
    expect(onValueCommitted).toHaveBeenCalledWith(6, expect.objectContaining({ reason: 'wheel' }))

    fireEvent.wheel(input, { deltaY: 100 })
    expect(input.value).toBe('5')
  })

  it('resets uncontrolled value on native form reset', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <form data-testid="form">
        <NumberField.Root defaultValue={4} name="count" onValueChange={onValueChange}>
          <NumberField.Input />
          <NumberField.Increment>+</NumberField.Increment>
        </NumberField.Root>
      </form>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }))
    expect(input.value).toBe('5')

    const form = screen.getByTestId('form') as HTMLFormElement
    form.reset()
    fireEvent(form, new Event('reset'))

    expect(input.value).toBe('4')
    expect(onValueChange).toHaveBeenLastCalledWith(4, expect.objectContaining({ reason: 'none' }))
  })

  it('integrates with Field.Root and Form', () => {
    render(() => (
      <Form>
        <Field.Root name="amount">
          <Field.Label>Amount</Field.Label>
          <NumberField.Root defaultValue={10} data-testid="root">
            <NumberField.Input />
          </NumberField.Root>
        </Field.Root>
      </Form>
    ))

    const input = screen.getByRole('textbox')
    const root = screen.getByTestId('root')
    expect(root.getAttribute('data-filled')).toBe('')

    fireEvent.focus(input)
    expect(root.getAttribute('data-focused')).toBe('')

    fireEvent.input(input, { target: { value: '20' } })
    expect(root.getAttribute('data-dirty')).toBe('')

    fireEvent.blur(input)
    expect(root.getAttribute('data-touched')).toBe('')
    expect(root.hasAttribute('data-focused')).toBe(false)
  })

  it('allows out-of-range typing when allowOutOfRange is true while clamping steps', () => {
    render(() => (
      <NumberField.Root defaultValue={5} min={0} max={10} allowOutOfRange>
        <NumberField.Input />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Root>
    ))

    const input = screen.getByRole('textbox') as HTMLInputElement
    fireEvent.input(input, { target: { value: '25' } })
    fireEvent.blur(input)
    expect(input.value).toBe('25')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.value).toBe('10')
  })
})
