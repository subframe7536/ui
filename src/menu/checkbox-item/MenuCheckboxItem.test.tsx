import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.CheckboxItem />', () => {
  describe('state management', () => {
    it('adds state and ARIA attributes when checked=true', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem checked>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox', { name: 'Item' })
      expect(item.getAttribute('aria-checked')).toBe('true')
      expect(item.getAttribute('data-checked')).toBe('')
      expect(item.hasAttribute('data-unchecked')).toBe(false)
    })

    it('adds state and ARIA attributes when checked=false', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem checked={false}>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox', { name: 'Item' })
      expect(item.getAttribute('aria-checked')).toBe('false')
      expect(item.getAttribute('data-unchecked')).toBe('')
      expect(item.hasAttribute('data-checked')).toBe(false)
    })

    it('toggles checked state when clicked', () => {
      render(() => (
        <Menu.Root>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'Open' }))
      const item = screen.getByRole('menuitemcheckbox')
      expect(item.getAttribute('aria-checked')).toBe('false')

      fireEvent.click(item)
      expect(item.getAttribute('aria-checked')).toBe('true')
      expect(item.getAttribute('data-checked')).toBe('')

      fireEvent.click(item)
      expect(item.getAttribute('aria-checked')).toBe('false')
      expect(item.getAttribute('data-unchecked')).toBe('')
    })

    it('toggles checked state when Space is pressed', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      item.focus()
      fireEvent.keyDown(item, { key: ' ' })
      fireEvent.keyUp(item, { key: ' ' })
      expect(item.getAttribute('aria-checked')).toBe('true')
      expect(item.getAttribute('data-checked')).toBe('')

      fireEvent.keyDown(item, { key: ' ' })
      fireEvent.keyUp(item, { key: ' ' })
      expect(item.getAttribute('aria-checked')).toBe('false')
      expect(item.getAttribute('data-unchecked')).toBe('')
    })

    it('toggles checked state when Enter is pressed', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      item.focus()
      fireEvent.keyDown(item, { key: 'Enter' })
      expect(item.getAttribute('aria-checked')).toBe('true')
      expect(item.getAttribute('data-checked')).toBe('')
    })

    it('calls onCheckedChange with reason item-press when clicked', () => {
      const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem onCheckedChange={onCheckedChange}>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      fireEvent.click(item)
      expect(onCheckedChange).toHaveBeenCalledTimes(1)
      expect(onCheckedChange).toHaveBeenLastCalledWith(
        true,
        expect.objectContaining({ reason: 'item-press' }),
      )

      fireEvent.click(item)
      expect(onCheckedChange).toHaveBeenCalledTimes(2)
      expect(onCheckedChange).toHaveBeenLastCalledWith(
        false,
        expect.objectContaining({ reason: 'item-press' }),
      )
    })

    it('does not toggle when onCheckedChange cancels the event', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem
                  onCheckedChange={(_, details) => {
                    details.cancel()
                  }}
                >
                  Item
                </Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      fireEvent.click(item)
      expect(item.getAttribute('aria-checked')).toBe('false')
      expect(item.hasAttribute('data-checked')).toBe(false)
    })

    it('supports controlled checked state updates', () => {
      const [checked, setChecked] = createSignal(false)
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem checked={checked()} onCheckedChange={setChecked}>
                  Item
                </Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      expect(item.getAttribute('aria-checked')).toBe('false')

      fireEvent.click(item)
      expect(checked()).toBe(true)
      expect(item.getAttribute('aria-checked')).toBe('true')

      setChecked(false)
      flush()
      expect(item.getAttribute('aria-checked')).toBe('false')
    })

    it('keeps unchecked/checked state when closed and reopened with keepMounted', async () => {
      render(() => (
        <Menu.Root modal={false}>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal keepMounted>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const trigger = screen.getByRole('button', { name: 'Open' })
      fireEvent.click(trigger)

      const item = screen.getByRole('menuitemcheckbox')
      fireEvent.click(item)
      expect(item.getAttribute('aria-checked')).toBe('true')

      fireEvent.click(trigger)
      fireEvent.click(trigger)

      const reopened = await waitFor(() => screen.getByRole('menuitemcheckbox'))
      expect(reopened.getAttribute('aria-checked')).toBe('true')
      expect(reopened.getAttribute('data-checked')).toBe('')
    })

    it('highlights on pointer move and clears highlight on pointer leave', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      fireEvent.pointerMove(item, { pointerType: 'mouse' })
      expect(item.getAttribute('data-highlighted')).toBe('')

      fireEvent.pointerLeave(item, { pointerType: 'mouse' })
      expect(item.hasAttribute('data-highlighted')).toBe(false)
    })

    it('supports dynamic class callback receiving checked and highlighted state', () => {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem
                  class={(state) =>
                    `${state.checked ? 'is-checked' : 'is-unchecked'} ${state.highlighted ? 'is-hl' : ''}`
                  }
                >
                  Item
                </Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      expect(item.className).toContain('is-unchecked')
      fireEvent.click(item)
      expect(item.className).toContain('is-checked')
    })
  })

  describe('prop: closeOnClick', () => {
    it('closes the menu when closeOnClick=true and the item is clicked', () => {
      render(() => (
        <Menu.Root>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem closeOnClick>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'Open' }))
      fireEvent.click(screen.getByRole('menuitemcheckbox'))
      expect(screen.queryByRole('menu')).toBeNull()
    })

    it('does not close the menu when clicked by default', () => {
      render(() => (
        <Menu.Root>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem>Item</Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'Open' }))
      fireEvent.click(screen.getByRole('menuitemcheckbox'))
      expect(screen.queryByRole('menu')).not.toBeNull()
    })
  })

  describe('prop: focusableWhenDisabled', () => {
    it('can be focused but ignores click, Enter, and Space when disabled', () => {
      const handleCheckedChange = vi.fn<(...args: Array<any>) => any>()
      const handleClick = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem
                  disabled
                  onCheckedChange={handleCheckedChange}
                  onClick={handleClick}
                >
                  Item
                </Menu.CheckboxItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const item = screen.getByRole('menuitemcheckbox')
      expect(item.getAttribute('aria-disabled')).toBe('true')
      expect(item.getAttribute('data-disabled')).toBe('')

      item.focus()
      expect(document.activeElement).toBe(item)

      fireEvent.keyDown(item, { key: 'Enter' })
      fireEvent.keyDown(item, { key: ' ' })
      fireEvent.keyUp(item, { key: ' ' })
      fireEvent.click(item)

      expect(handleCheckedChange).not.toHaveBeenCalled()
      expect(handleClick).not.toHaveBeenCalled()
      expect(item.getAttribute('aria-checked')).toBe('false')
    })
  })
})
