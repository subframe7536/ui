import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.ItemText', () => {
  it('publishes text content as the item label and supports render prop', () => {
    render(() => (
      <Select.Root defaultOpen defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText
                  data-testid="item-text"
                  render={(props) => <span {...props} data-custom="item-text" />}
                >
                  Custom Alpha
                </Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const text = screen.getByTestId('item-text')
    expect(text.tagName).toBe('SPAN')
    expect(text.getAttribute('data-custom')).toBe('item-text')
    expect(text.textContent).toBe('Custom Alpha')
    expect(screen.getByRole('combobox', { hidden: true }).textContent).toContain('Custom Alpha')
  })
})
