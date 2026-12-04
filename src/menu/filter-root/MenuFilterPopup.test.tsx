import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Popup /> inside FilterProvider', () => {
  it('uses role="dialog" on popup and role="menu" on Menu.List', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup data-testid="popup">
                <Menu.Input />
                <Menu.List data-testid="list">
                  <Menu.Item>Item</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByTestId('popup').getAttribute('role')).toBe('dialog')
    expect(screen.getByTestId('list').getAttribute('role')).toBe('menu')
  })
})
