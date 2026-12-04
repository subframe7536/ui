import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../direction-provider'
import { Field } from '../field'
import { Form } from '../form'
import { Radio } from '../radio'

import { RadioGroup, RadioGroupDataAttributes } from './index'

describe('<RadioGroup />', () => {
  it('manages uncontrolled defaultValue and calls onValueChange with REASONS.none', () => {
    const handleValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <RadioGroup defaultValue="a" onValueChange={handleValueChange}>
        <Radio.Root value="a" aria-label="A" />
        <Radio.Root value="b" aria-label="B" />
      </RadioGroup>
    ))

    const group = screen.getByRole('radiogroup')
    const radioA = screen.getByRole('radio', { name: 'A' })
    const radioB = screen.getByRole('radio', { name: 'B' })
    expect(group).toBeTruthy()
    expect(radioA.getAttribute('aria-checked')).toBe('true')
    expect(radioB.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(radioB)
    expect(radioA.getAttribute('aria-checked')).toBe('false')
    expect(radioB.getAttribute('aria-checked')).toBe('true')
    expect(handleValueChange).toHaveBeenCalledTimes(1)
    expect(handleValueChange.mock.calls[0]![0]).toBe('b')
    expect(handleValueChange.mock.calls[0]![1].reason).toBe('none')
  })

  it('supports controlled value and cancel()', () => {
    function Controlled() {
      const [val, setVal] = createSignal('a')
      return (
        <RadioGroup
          value={val()}
          onValueChange={(next, details) => {
            if (next === 'b') {
              details.cancel()
              return
            }
            setVal(next)
          }}
        >
          <Radio.Root value="a" aria-label="A" />
          <Radio.Root value="b" aria-label="B" />
          <Radio.Root value="c" aria-label="C" />
        </RadioGroup>
      )
    }

    render(() => <Controlled />)
    const radioA = screen.getByRole('radio', { name: 'A' })
    const radioB = screen.getByRole('radio', { name: 'B' })
    const radioC = screen.getByRole('radio', { name: 'C' })

    fireEvent.click(radioB)
    expect(radioA.getAttribute('aria-checked')).toBe('true')
    expect(radioB.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(radioC)
    expect(radioC.getAttribute('aria-checked')).toBe('true')
  })

  it('supports roving focus, arrow key selection, skipping disabled, and RTL', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <RadioGroup defaultValue="a">
          <Radio.Root value="a" aria-label="A" />
          <Radio.Root value="b" aria-label="B" disabled />
          <Radio.Root value="c" aria-label="C" />
        </RadioGroup>
      </DirectionProvider>
    ))

    const radioA = screen.getByRole('radio', { name: 'A' })
    const radioC = screen.getByRole('radio', { name: 'C' })
    expect(radioA.getAttribute('tabindex')).toBe('0')
    expect(radioC.getAttribute('tabindex')).toBe('-1')

    radioA.focus()
    fireEvent.keyDown(radioA, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(radioC)
    expect(radioC.getAttribute('aria-checked')).toBe('true')
    expect(radioC.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(radioC, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(radioA)
    expect(radioA.getAttribute('aria-checked')).toBe('true')
  })

  it('integrates with Field.Root, Form reset, disabled, and inputRef', () => {
    let forwardedInput: HTMLInputElement | null = null
    render(() => (
      <Form data-testid="form">
        <Field.Root name="size">
          <RadioGroup
            defaultValue="s"
            required
            inputRef={(el) => {
              forwardedInput = el
            }}
          >
            <Radio.Root value="s" aria-label="Small" />
            <Radio.Root value="l" aria-label="Large" />
          </RadioGroup>
        </Field.Root>
        <RadioGroup disabled data-testid="disabled-group">
          <Radio.Root value="x" aria-label="X" />
        </RadioGroup>
      </Form>
    ))

    expect(forwardedInput).toBeInstanceOf(HTMLInputElement)
    expect(
      screen.getByTestId('disabled-group').hasAttribute(RadioGroupDataAttributes.disabled),
    ).toBe(true)
    expect(screen.getByRole('radio', { name: 'X' }).getAttribute('tabindex')).toBe('-1')

    const large = screen.getByRole('radio', { name: 'Large' })
    fireEvent.click(large)
    expect(large.getAttribute('aria-checked')).toBe('true')
    ;(screen.getByTestId('form') as HTMLFormElement).reset()
    flush()
    expect(large.getAttribute('aria-checked')).toBe('false')
    expect(screen.getByRole('radio', { name: 'Small' }).getAttribute('aria-checked')).toBe('true')
  })
})
