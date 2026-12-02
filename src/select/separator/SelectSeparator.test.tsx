import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Separator', () => {
  it('renders role="separator" and supports class and render prop', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">Alpha</Select.Item>
              <Select.Separator
                class={() => 'sep-cls'}
                render={(props) => <hr {...props} data-custom="sep" />}
              />
              <Select.Item value="b">Beta</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const sep = screen.getByRole('separator')
    expect(sep.tagName).toBe('HR')
    expect(sep.className).toBe('sep-cls')
    expect(sep.getAttribute('data-custom')).toBe('sep')
  })
})
