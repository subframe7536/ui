import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Checkbox, CheckboxIndicatorDataAttributes } from '../index'

describe('<Checkbox.Indicator />', () => {
  it('stays mounted when keepMounted is true and mirrors checked/unchecked data attributes', () => {
    render(() => (
      <Checkbox.Root aria-label="Toggle">
        <Checkbox.Indicator
          keepMounted
          data-testid="indicator"
          class={(state) => (state.checked ? 'is-checked' : 'is-unchecked')}
        >
          ✓
        </Checkbox.Indicator>
      </Checkbox.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Toggle' })
    const indicator = screen.getByTestId('indicator')

    expect(indicator.classList.contains('is-unchecked')).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(true)

    fireEvent.click(box)
    expect(indicator.classList.contains('is-checked')).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(true)
  })

  it('throws when rendered outside Checkbox.Root', () => {
    expect(() => render(() => <Checkbox.Indicator />)).toThrow(/CheckboxRootContext is missing/)
  })
})
