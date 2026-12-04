import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../menu'

import { Menubar } from './Menubar'

function renderMenubar(
  props: {
    orientation?: 'horizontal' | 'vertical'
    modal?: boolean
    disabled?: boolean
    loopFocus?: boolean
  } = {},
) {
  return render(() => (
    <Menubar {...props}>
      <Menu.Root>
        <Menu.Trigger>File</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>New</Menu.Item>
              <Menu.Item>Open</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger>Edit</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Undo</Menu.Item>
              <Menu.Item>Redo</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger>View</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Zoom In</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  ))
}

describe('<Menubar />', () => {
  it('renders with role="menubar" and default attributes', () => {
    renderMenubar()
    const menubar = screen.getByRole('menubar')
    expect(menubar.getAttribute('aria-orientation')).toBe('horizontal')
    expect(menubar.getAttribute('data-orientation')).toBe('horizontal')
    expect(menubar.getAttribute('data-modal')).toBe('')
    expect(menubar.hasAttribute('data-has-submenu-open')).toBe(false)
  })

  it('opens a menu on click and sets data-has-submenu-open', () => {
    renderMenubar()
    const menubar = screen.getByRole('menubar')
    const fileTrigger = screen.getByRole('menuitem', { name: 'File' })

    fireEvent.click(fileTrigger)
    expect(menubar.getAttribute('data-has-submenu-open')).toBe('')
    expect(screen.getByRole('menuitem', { name: 'New' })).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(menubar.hasAttribute('data-has-submenu-open')).toBe(false)
  })

  it('switches open menu on hover when a submenu is already open', () => {
    renderMenubar()
    const fileTrigger = screen.getByRole('menuitem', { name: 'File' })
    const editTrigger = screen.getByRole('menuitem', { name: 'Edit' })

    fireEvent.click(fileTrigger)
    expect(screen.getByRole('menuitem', { name: 'New' })).toBeTruthy()

    fireEvent.pointerEnter(editTrigger, { pointerType: 'mouse' })
    expect(screen.getByRole('menuitem', { name: 'Undo' })).toBeTruthy()
    expect(screen.queryByRole('menuitem', { name: 'New' })).toBeNull()
  })

  it('navigates between triggers with ArrowRight, ArrowLeft, Home, and End', () => {
    renderMenubar()
    const fileTrigger = screen.getByRole('menuitem', { name: 'File' })
    const editTrigger = screen.getByRole('menuitem', { name: 'Edit' })
    const viewTrigger = screen.getByRole('menuitem', { name: 'View' })

    fileTrigger.focus()
    fireEvent.keyDown(fileTrigger, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(editTrigger)

    fireEvent.keyDown(editTrigger, { key: 'End' })
    expect(document.activeElement).toBe(viewTrigger)

    fireEvent.keyDown(viewTrigger, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(fileTrigger)

    fireEvent.keyDown(fileTrigger, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(viewTrigger)

    fireEvent.keyDown(viewTrigger, { key: 'Home' })
    expect(document.activeElement).toBe(fileTrigger)
  })

  it('supports vertical orientation and disabled state', () => {
    renderMenubar({ orientation: 'vertical', disabled: true, modal: false })
    const menubar = screen.getByRole('menubar')
    expect(menubar.getAttribute('aria-orientation')).toBe('vertical')
    expect(menubar.getAttribute('data-orientation')).toBe('vertical')
    expect(menubar.hasAttribute('data-modal')).toBe(false)

    const fileTrigger = screen.getByRole('menuitem', { name: 'File' })
    expect((fileTrigger as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(fileTrigger)
    expect(screen.queryByRole('menuitem', { name: 'New' })).toBeNull()
  })

  it('supports function class, style, and render prop', () => {
    let seenModal: boolean | undefined
    render(() => (
      <Menubar
        modal={false}
        class={(state) => (state.modal ? 'modal' : 'non-modal')}
        render={(props, state) => {
          seenModal = state.modal
          return <nav {...props} data-custom="true" />
        }}
      >
        <Menu.Root>
          <Menu.Trigger>File</Menu.Trigger>
        </Menu.Root>
      </Menubar>
    ))
    const menubar = screen.getByRole('menubar')
    expect(menubar.tagName).toBe('NAV')
    expect(menubar.classList.contains('non-modal')).toBe(true)
    expect(menubar.getAttribute('data-custom')).toBe('true')
    expect(seenModal).toBe(false)
  })
})
