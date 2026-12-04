import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.LinkItem />', () => {
  it('renders an anchor with role="menuitem" and respects closeOnClick', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.LinkItem href="#docs">Docs</Menu.LinkItem>
              <Menu.LinkItem href="#about" closeOnClick>
                About
              </Menu.LinkItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const docs = screen.getByRole('menuitem', { name: 'Docs' })
    expect(docs.tagName).toBe('A')
    expect(docs.getAttribute('href')).toBe('#docs')
    fireEvent.click(docs)
    expect(screen.getByRole('menu')).toBeTruthy()

    const about = screen.getByRole('menuitem', { name: 'About' })
    fireEvent.click(about)
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
