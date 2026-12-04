import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('Menu filter submenu trigger', () => {
  it('filters submenu triggers by label and opens submenu when matched', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.List>
                  <Menu.Item>Print</Menu.Item>
                  <Menu.SubmenuRoot>
                    <Menu.SubmenuTrigger>Export Options</Menu.SubmenuTrigger>
                    <Menu.Portal>
                      <Menu.Positioner>
                        <Menu.Popup>
                          <Menu.Item>CSV</Menu.Item>
                        </Menu.Popup>
                      </Menu.Positioner>
                    </Menu.Portal>
                  </Menu.SubmenuRoot>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox'), { target: { value: 'exp' } })
    const subTrigger = screen.getByText('Export Options')
    expect(subTrigger.hasAttribute('hidden')).toBe(false)
    expect(screen.getByText('Print').hasAttribute('hidden')).toBe(true)

    fireEvent.click(subTrigger)
    expect(screen.getByRole('menuitem', { name: 'CSV' })).toBeTruthy()
  })
})
