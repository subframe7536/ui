import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> wrapping <Menu.SubmenuRoot />', () => {
  it('enables filtering inside a submenu wrapped in its own FilterProvider', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>Languages</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input placeholder="Filter language..." />
                        <Menu.List>
                          <Menu.Item>TypeScript</Menu.Item>
                          <Menu.Item>Rust</Menu.Item>
                        </Menu.List>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.FilterProvider>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'Languages' }))
    const input = screen.getByPlaceholderText('Filter language...')
    fireEvent.input(input, { target: { value: 'rust' } })
    expect(screen.getByText('Rust').hasAttribute('hidden')).toBe(false)
    expect(screen.getByText('TypeScript').hasAttribute('hidden')).toBe(true)
  })
})
