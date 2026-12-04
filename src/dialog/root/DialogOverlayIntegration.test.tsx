import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../../menu'
import { Popover } from '../../popover'
import { Tooltip } from '../../tooltip'
import { Dialog } from '../index'

describe('Dialog x Popover, Tooltip & Menu integration', () => {
  it('dismisses a nested Popover on Escape without closing the parent Dialog', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="dialog-popup">
            <Dialog.Title>Parent Dialog</Dialog.Title>
            <Popover.Root>
              <Popover.Trigger>Open Popover</Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner>
                  <Popover.Popup data-testid="popover-popup">
                    <Popover.Title>Nested Popover</Popover.Title>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const dialogPopup = screen.getByTestId('dialog-popup')
    expect(dialogPopup).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Open Popover' }))
    flush()
    expect(screen.getByTestId('popover-popup')).toBeTruthy()

    // First Escape closes only the topmost Popover layer
    fireEvent.keyDown(document, { key: 'Escape' })
    flush()
    expect(screen.queryByTestId('popover-popup')).toBeNull()
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()

    // Second Escape closes the parent Dialog
    fireEvent.keyDown(document, { key: 'Escape' })
    flush()
    expect(screen.queryByTestId('dialog-popup')).toBeNull()
  })

  it('does not dismiss the parent Dialog when clicking inside a nested Popover popup', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="dialog-popup">
            <Dialog.Title>Parent Dialog</Dialog.Title>
            <Popover.Root>
              <Popover.Trigger>Popover Trigger</Popover.Trigger>
              <Popover.Portal>
                <Popover.Positioner>
                  <Popover.Popup data-testid="popover-popup">
                    <button type="button">Inside Popover</button>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Popover Trigger' }))
    flush()
    const insideBtn = screen.getByRole('button', { name: 'Inside Popover' })
    fireEvent.pointerDown(insideBtn, { button: 0 })
    fireEvent.click(insideBtn)
    flush()

    expect(screen.queryByTestId('popover-popup')).not.toBeNull()
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()
  })

  it('opens and dismisses a Tooltip inside an open Dialog without closing the Dialog', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="dialog-popup">
            <Dialog.Title>Dialog With Tooltip</Dialog.Title>
            <Tooltip.Root>
              <Tooltip.Trigger>Info</Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Positioner>
                  <Tooltip.Popup data-testid="tooltip-popup">Helpful hint</Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Info' })
    fireEvent.focus(trigger)
    flush()

    expect(screen.getByTestId('tooltip-popup').textContent).toBe('Helpful hint')
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()

    fireEvent.blur(trigger)
    flush()
    expect(screen.queryByTestId('tooltip-popup')).toBeNull()
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()
  })

  it('dismisses a nested Menu on Escape without closing the parent Dialog', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="dialog-popup">
            <Dialog.Title>Dialog With Menu</Dialog.Title>
            <Menu.Root>
              <Menu.Trigger>Open Menu</Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup data-testid="menu-popup">
                    <Menu.Item>Action</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open Menu' }))
    flush()
    expect(screen.getByTestId('menu-popup')).toBeTruthy()

    // First Escape closes only the topmost Menu layer
    fireEvent.keyDown(document, { key: 'Escape' })
    flush()
    expect(screen.queryByTestId('menu-popup')).toBeNull()
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()

    // Second Escape closes the parent Dialog
    fireEvent.keyDown(document, { key: 'Escape' })
    flush()
    expect(screen.queryByTestId('dialog-popup')).toBeNull()
  })

  it('does not dismiss the parent Dialog when selecting an item in a nested Menu', () => {
    let clicked = false
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="dialog-popup">
            <Dialog.Title>Dialog With Menu</Dialog.Title>
            <Menu.Root>
              <Menu.Trigger>Open Menu</Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner>
                  <Menu.Popup data-testid="menu-popup">
                    <Menu.Item onClick={() => (clicked = true)}>Run Action</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open Menu' }))
    flush()

    const item = screen.getByRole('menuitem', { name: 'Run Action' })
    fireEvent.pointerDown(item, { button: 0 })
    fireEvent.click(item)
    flush()

    expect(clicked).toBe(true)
    expect(screen.queryByTestId('menu-popup')).toBeNull()
    expect(screen.queryByTestId('dialog-popup')).not.toBeNull()
  })

  it('opens a Dialog triggered from a Menu.Item and closes the Menu cleanly', () => {
    const [dialogOpen, setDialogOpen] = createSignal(false)

    render(() => (
      <>
        <Menu.Root>
          <Menu.Trigger>Actions</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup data-testid="menu-popup">
                <Menu.Item onClick={() => setDialogOpen(true)}>Open Dialog</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Dialog.Root open={dialogOpen()} onOpenChange={setDialogOpen}>
          <Dialog.Portal>
            <Dialog.Popup data-testid="dialog-popup">
              <Dialog.Title>Opened From Menu</Dialog.Title>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Actions' }))
    flush()
    expect(screen.getByTestId('menu-popup')).toBeTruthy()

    fireEvent.click(screen.getByRole('menuitem', { name: 'Open Dialog' }))
    flush()

    expect(screen.queryByTestId('menu-popup')).toBeNull()
    expect(screen.getByTestId('dialog-popup')).toBeTruthy()
  })
})
