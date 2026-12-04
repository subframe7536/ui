import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('Menu filter item matching', () => {
  it('uses the label prop for filtering when provided', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.List>
                  <Menu.Item label="United States">US</Menu.Item>
                  <Menu.Item label="Canada">CA</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox'), { target: { value: 'united' } })
    expect(screen.getByText('US').hasAttribute('hidden')).toBe(false)
    expect(screen.getByText('CA').hasAttribute('hidden')).toBe(true)
  })
})
