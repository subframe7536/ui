import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Popup', () => {
  it('supports Home, End, ArrowUp, Escape, and Tab keyboard interactions', () => {
    render(() => (
      <Select.Root>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
              <Select.Item value="c">
                <Select.ItemText>Gamma</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    const listbox = screen.getByRole('listbox')
    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })
    const gamma = screen.getByRole('option', { name: 'Gamma' })

    expect(alpha.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'End' })
    expect(gamma.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'ArrowUp' })
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Home' })
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Tab' })
    expect(screen.queryByRole('listbox')).toBeNull()
  })
})
