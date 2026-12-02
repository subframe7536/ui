import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Group', () => {
  it('renders role="group" and associates aria-labelledby with Select.GroupLabel', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Group class={() => 'group-cls'}>
                <Select.GroupLabel id="fruits-label">Fruits</Select.GroupLabel>
                <Select.Item value="apple">Apple</Select.Item>
              </Select.Group>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const group = screen.getByRole('group')
    expect(group.className).toBe('group-cls')
    expect(group.getAttribute('aria-labelledby')).toBe('fruits-label')
  })
})
