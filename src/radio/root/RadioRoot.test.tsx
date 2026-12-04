import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { RadioGroup } from '../../radio-group'
import { Radio, RadioRootDataAttributes } from '../index'

describe('<Radio.Root />', () => {
  it('selects on click and Space, ignores Enter, and respects readOnly/disabled', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <RadioGroup onValueChange={onValueChange}>
        <Radio.Root value="a" aria-label="A">
          <Radio.Indicator data-testid="ind-a" />
        </Radio.Root>
        <Radio.Root value="b" aria-label="B" readOnly />
        <Radio.Root value="c" aria-label="C" disabled />
      </RadioGroup>
    ))

    const radioA = screen.getByRole('radio', { name: 'A' })
    const radioB = screen.getByRole('radio', { name: 'B' })
    const radioC = screen.getByRole('radio', { name: 'C' })

    expect(radioA.getAttribute('aria-checked')).toBe('false')
    expect(radioA.hasAttribute(RadioRootDataAttributes.unchecked)).toBe(true)
    expect(screen.queryByTestId('ind-a')).toBeNull()

    // Enter must not activate radio
    fireEvent.keyDown(radioA, { key: 'Enter' })
    expect(radioA.getAttribute('aria-checked')).toBe('false')

    // Space activates radio
    fireEvent.keyDown(radioA, { key: ' ' })
    fireEvent.keyUp(radioA, { key: ' ' })
    expect(radioA.getAttribute('aria-checked')).toBe('true')
    expect(radioA.hasAttribute(RadioRootDataAttributes.checked)).toBe(true)
    expect(screen.getByTestId('ind-a')).toBeTruthy()

    // readOnly and disabled do not fire onValueChange
    fireEvent.click(radioB)
    fireEvent.click(radioC)
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it('submits selected radio value in a native form', () => {
    const { container } = render(() => (
      <form>
        <RadioGroup name="plan" defaultValue="pro">
          <Radio.Root value="free" aria-label="Free" />
          <Radio.Root value="pro" aria-label="Pro" />
        </RadioGroup>
      </form>
    ))

    const formEl = container.querySelector('form')!
    expect(new FormData(formEl).get('plan')).toBe('pro')

    fireEvent.click(screen.getByRole('radio', { name: 'Free' }))
    expect(new FormData(formEl).get('plan')).toBe('free')
  })
})
