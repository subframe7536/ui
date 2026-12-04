import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Item />', () => {
  it('calls onClick and closes menu by default unless closeOnClick is false', () => {
    const onStay = vi.fn<(...args: Array<any>) => any>()
    const onClose = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item closeOnClick={false} onClick={onStay}>
                Stay Open
              </Menu.Item>
              <Menu.Item onClick={onClose}>Close Menu</Menu.Item>
              <Menu.Item disabled onClick={onClose}>
                Disabled Item
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const stay = screen.getByRole('menuitem', { name: 'Stay Open' })
    fireEvent.click(stay)
    expect(onStay).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('menu')).toBeTruthy()

    const disabledItem = screen.getByRole('menuitem', { name: 'Disabled Item' })
    expect(disabledItem.getAttribute('aria-disabled')).toBe('true')
    expect(disabledItem.getAttribute('data-disabled')).toBe('')
    fireEvent.click(disabledItem)
    expect(onClose).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('menuitem', { name: 'Close Menu' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('highlights on pointerMove and clears on pointerLeave', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Hoverable</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const item = screen.getByRole('menuitem', { name: 'Hoverable' })
    fireEvent.pointerMove(item, { pointerType: 'mouse' })
    expect(item.getAttribute('data-highlighted')).toBe('')
    fireEvent.pointerLeave(item, { pointerType: 'mouse' })
    expect(item.hasAttribute('data-highlighted')).toBe(false)
  })
})
