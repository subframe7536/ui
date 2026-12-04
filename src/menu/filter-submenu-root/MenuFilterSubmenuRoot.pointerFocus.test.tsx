import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.SubmenuRoot /> filter pointer focus', () => {
  it('highlights submenu items on pointerMove without losing filter input visibility', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.FilterProvider>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>Pick</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Input />
                        <Menu.List>
                          <Menu.Item>One</Menu.Item>
                          <Menu.Item>Two</Menu.Item>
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

    fireEvent.click(screen.getByRole('menuitem', { name: 'Pick' }))
    const two = screen.getByRole('menuitem', { name: 'Two' })
    fireEvent.pointerMove(two, { pointerType: 'mouse' })
    expect(two.getAttribute('data-highlighted')).toBe('')
  })
})
