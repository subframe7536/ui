import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.ItemIndicator', () => {
  it('mounts only when selected by default and supports custom children and render prop', () => {
    render(() => (
      <Select.Root defaultOpen defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
                <Select.ItemIndicator
                  data-testid="indicator-a"
                  render={(props) => <em {...props} />}
                >
                  OK
                </Select.ItemIndicator>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
                <Select.ItemIndicator data-testid="indicator-b" />
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const indA = screen.getByTestId('indicator-a')
    expect(indA.tagName).toBe('EM')
    expect(indA.textContent).toBe('OK')
    expect(indA.getAttribute('aria-hidden')).toBe('true')
    expect(indA.hasAttribute('data-selected')).toBe(true)
    expect(screen.queryByTestId('indicator-b')).toBeNull()
  })
})
