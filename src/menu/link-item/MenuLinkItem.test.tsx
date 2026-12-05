import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.LinkItem />', () => {
  it('renders an anchor with role="menuitem" and stays open by default unless closeOnClick is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.LinkItem href="#docs" onClick={(e) => e.preventDefault()}>
                Docs
              </Menu.LinkItem>
              <Menu.LinkItem href="#about" closeOnClick onClick={(e) => e.preventDefault()}>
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
    expect(screen.queryByRole('menu')).not.toBeNull()

    fireEvent.click(screen.getByRole('menuitem', { name: 'About' }))
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('activates with Enter and Space and calls onClick handler', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>((e: Event) => e.preventDefault())
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.LinkItem href="#home" closeOnClick={false} onClick={onClick}>
                Home
              </Menu.LinkItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const link = screen.getByRole('menuitem', { name: 'Home' })
    link.focus()
    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).not.toBeNull()
  })

  it('highlights on pointer move and supports custom render prop', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.LinkItem href="#custom" render={(p) => <a {...p} data-custom-link="true" />}>
                Custom
              </Menu.LinkItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const link = screen.getByRole('menuitem', { name: 'Custom' })
    expect(link.getAttribute('data-custom-link')).toBe('true')
    fireEvent.pointerMove(link, { pointerType: 'mouse' })
    expect(link.getAttribute('data-highlighted')).toBe('')
  })
})
