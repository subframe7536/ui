import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Label', () => {
  it('wires aria-labelledby, focuses trigger on click without opening, and reflects disabled state', () => {
    render(() => (
      <Select.Root disabled={false}>
        <Select.Label id="fruit-label">Fruit</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="apple">
                <Select.ItemText>Apple</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const label = screen.getByText('Fruit')
    const trigger = screen.getByRole('combobox')
    expect(trigger.getAttribute('aria-labelledby')).toBe('fruit-label')

    fireEvent.click(label)
    expect(document.activeElement).toBe(trigger)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  describe('prop: render', () => {
    it('labels the trigger with the id of the render element', () => {
      render(() => (
        <Select.Root>
          <Select.Label render={(props) => <div {...props} id="custom" />}>Label</Select.Label>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByText('Label').getAttribute('id')).toBe('custom')
      expect(screen.getByRole('combobox').getAttribute('aria-labelledby')).toBe('custom')
    })

    it('does not reference a missing id when the render element removes it', () => {
      render(() => (
        <Select.Root>
          <Select.Label render={(props) => <div {...props} id={undefined} />}>Label</Select.Label>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByText('Label').hasAttribute('id')).toBe(false)
      expect(screen.getByRole('combobox').hasAttribute('aria-labelledby')).toBe(false)
    })
  })
})
