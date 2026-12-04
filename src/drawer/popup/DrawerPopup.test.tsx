import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { AlertDialog } from '../../alert-dialog'
import { Dialog } from '../../dialog'
import { Drawer } from '../index'

afterEach(cleanup)

describe('drawer.Popup', () => {
  it('defaults initial focus to the popup element and respects initialFocus={false}', () => {
    render(() => (
      <Drawer.Root>
        <Drawer.Trigger>Open</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup data-testid="popup">
              <button type="button">Inner Button</button>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    trigger.focus()
    fireEvent.click(trigger)

    const popup = screen.getByTestId('popup')
    expect(document.activeElement).toBe(popup)
  })

  it('leaves focus on trigger when initialFocus is false', () => {
    render(() => (
      <Drawer.Root>
        <Drawer.Trigger>Open</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup initialFocus={false} data-testid="popup">
              <button type="button">Inner Button</button>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    trigger.focus()
    fireEvent.click(trigger)

    expect(document.activeElement).toBe(trigger)
  })

  it('stops composite navigation keys from escaping the popup', () => {
    const parentKeyDown = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <div onKeyDown={parentKeyDown}>
        <Drawer.Root defaultOpen>
          <Drawer.Portal container={document.body}>
            <Drawer.Viewport>
              <Drawer.Popup data-testid="popup">
                <button type="button">Item</button>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    ))

    const popup = screen.getByTestId('popup')
    const keyEvent = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true })
    const stopPropSpy = vi.spyOn(keyEvent, 'stopPropagation')
    popup.dispatchEvent(keyEvent)
    expect(stopPropSpy).toHaveBeenCalled()
  })

  it('tracks nested drawers via data-nested, data-nested-drawer-open, and --nested-drawers', () => {
    render(() => (
      <Drawer.Root defaultOpen>
        <Drawer.Portal>
          <Drawer.Viewport data-testid="parent-viewport">
            <Drawer.Popup data-testid="parent-popup">
              Parent
              <Drawer.Root>
                <Drawer.Trigger>Open Nested</Drawer.Trigger>
                <Drawer.Portal>
                  <Drawer.Viewport data-testid="child-viewport">
                    <Drawer.Popup data-testid="child-popup">
                      Child
                      <Drawer.Close>Close Nested</Drawer.Close>
                    </Drawer.Popup>
                  </Drawer.Viewport>
                </Drawer.Portal>
              </Drawer.Root>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const parentPopup = screen.getByTestId('parent-popup')
    expect(parentPopup.hasAttribute('data-nested')).toBe(false)
    expect(parentPopup.hasAttribute('data-nested-drawer-open')).toBe(false)
    expect(parentPopup.style.getPropertyValue('--nested-drawers')).toBe('0')

    fireEvent.click(screen.getByRole('button', { name: 'Open Nested' }))

    const childPopup = screen.getByTestId('child-popup')
    const childViewport = screen.getByTestId('child-viewport')
    expect(childPopup.hasAttribute('data-nested')).toBe(true)
    expect(childViewport.hasAttribute('data-nested')).toBe(true)
    expect(parentPopup.hasAttribute('data-nested-drawer-open')).toBe(true)
    expect(parentPopup.style.getPropertyValue('--nested-drawers')).toBe('1')

    fireEvent.click(screen.getByRole('button', { name: 'Close Nested' }))
    expect(parentPopup.hasAttribute('data-nested-drawer-open')).toBe(false)
    expect(parentPopup.style.getPropertyValue('--nested-drawers')).toBe('0')
  })

  it('does not treat Dialog or AlertDialog inside Drawer as nested drawers', () => {
    render(() => (
      <Drawer.Root defaultOpen>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup data-testid="drawer-popup">
              <Dialog.Root>
                <Dialog.Trigger>Open Dialog</Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Popup>Plain Dialog</Dialog.Popup>
                </Dialog.Portal>
              </Dialog.Root>
              <AlertDialog.Root>
                <AlertDialog.Trigger>Open Alert</AlertDialog.Trigger>
                <AlertDialog.Portal>
                  <AlertDialog.Popup>Plain Alert</AlertDialog.Popup>
                </AlertDialog.Portal>
              </AlertDialog.Root>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const drawerPopup = screen.getByTestId('drawer-popup')

    fireEvent.click(screen.getByRole('button', { name: 'Open Dialog' }))
    expect(drawerPopup.hasAttribute('data-nested-drawer-open')).toBe(false)
    expect(drawerPopup.style.getPropertyValue('--nested-drawers')).toBe('0')

    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('button', { name: 'Open Alert' }))
    expect(drawerPopup.hasAttribute('data-nested-drawer-open')).toBe(false)
    expect(drawerPopup.style.getPropertyValue('--nested-drawers')).toBe('0')
  })

  it('supports functional class, style, ref composition, and render prop', () => {
    let refNode: HTMLDivElement | undefined

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="right">
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup
              data-testid="popup"
              ref={(el) => (refNode = el)}
              class={(state) => (state.open ? `is-open dir-${state.swipeDirection}` : 'is-closed')}
              style={(state) => ({ opacity: state.open ? '1' : '0' })}
              render={(props, state) => (
                <section {...props} data-custom-open={String(state.open)} />
              )}
            >
              Custom Popup
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.tagName).toBe('SECTION')
    expect(popup.getAttribute('data-custom-open')).toBe('true')
    expect(popup.className).toContain('is-open')
    expect(popup.className).toContain('dir-right')
    expect(popup.style.opacity).toBe('1')
    expect(refNode).toBe(popup)
  })
})
