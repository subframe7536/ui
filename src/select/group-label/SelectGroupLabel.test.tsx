import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.GroupLabel', () => {
  it('renders role="presentation" with generated or custom id and supports render prop', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Group>
                <Select.GroupLabel render={(props) => <span {...props} data-custom="gl" />}>
                  Category
                </Select.GroupLabel>
                <Select.Item value="a">Alpha</Select.Item>
              </Select.Group>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const label = screen.getByText('Category')
    expect(label.tagName).toBe('SPAN')
    expect(label.getAttribute('role')).toBe('presentation')
    expect(label.getAttribute('data-custom')).toBe('gl')
    expect(label.id).toBeTruthy()
    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe(label.id)
  })
})
