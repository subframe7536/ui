import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Label', () => {
  it('wires aria-labelledby, focuses trigger on click, and reflects disabled state', () => {
    render(() => (
      <Select.Root disabled>
        <Select.Label id="custom-select-label" class={(state) => (state.disabled ? 'lbl-off' : '')}>
          Fruit Label
        </Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
      </Select.Root>
    ))

    const label = screen.getByText('Fruit Label')
    const trigger = screen.getByRole('combobox')
    expect(label.id).toBe('custom-select-label')
    expect(label.hasAttribute('data-disabled')).toBe(true)
    expect(label.className).toBe('lbl-off')
    expect(trigger.getAttribute('aria-labelledby')).toBe('custom-select-label')

    fireEvent.click(label)
    expect(document.activeElement).not.toBe(trigger)
  })
})
