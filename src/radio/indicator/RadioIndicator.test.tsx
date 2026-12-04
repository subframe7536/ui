import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { RadioGroup } from '../../radio-group'
import { Radio, RadioIndicatorDataAttributes } from '../index'

describe('<Radio.Indicator />', () => {
  it('stays mounted when keepMounted is true and mirrors checked/unchecked data attributes', () => {
    render(() => (
      <RadioGroup defaultValue="a">
        <Radio.Root value="a" aria-label="A">
          <Radio.Indicator keepMounted data-testid="ind-a" />
        </Radio.Root>
        <Radio.Root value="b" aria-label="B">
          <Radio.Indicator
            keepMounted
            data-testid="ind-b"
            class={(state) => (state.checked ? 'is-on' : 'is-off')}
          />
        </Radio.Root>
      </RadioGroup>
    ))

    const indB = screen.getByTestId('ind-b')
    expect(indB.classList.contains('is-off')).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.unchecked)).toBe(true)

    fireEvent.click(screen.getByRole('radio', { name: 'B' }))
    expect(indB.classList.contains('is-on')).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.checked)).toBe(true)
  })

  it('throws when rendered outside Radio.Root', () => {
    expect(() => render(() => <Radio.Indicator />)).toThrow(/RadioRootContext is missing/)
  })
})
