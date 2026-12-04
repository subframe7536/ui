import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { ContextMenu } from '../index'

describe('<ContextMenu.Root />', () => {
  it('opens on right click (contextmenu) and closes on Escape or item click', () => {
    const onSelect = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Right click area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item onClick={onSelect}>Copy</ContextMenu.Item>
              <ContextMenu.Item>Paste</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByText('Right click area')
    expect(screen.queryByRole('menu')).toBeNull()

    fireEvent.contextMenu(trigger, { clientX: 100, clientY: 120 })
    expect(screen.getByRole('menu')).toBeTruthy()
    expect(trigger.getAttribute('data-popup-open')).toBe('')

    fireEvent.click(screen.getByRole('menuitem', { name: 'Copy' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('supports controlled open state and cancelable onOpenChange', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>((_open, details) => {
      if (details.reason === 'escape-key') {
        details.cancel()
      }
    })
    const [open, setOpen] = createSignal(false)

    render(() => (
      <ContextMenu.Root
        open={open()}
        onOpenChange={(next, details) => {
          onOpenChange(next, details)
          if (!details.isCanceled) {
            setOpen(next)
          }
        }}
      >
        <ContextMenu.Trigger>Target</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Action</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Target'))
    expect(screen.getByRole('menu')).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('menu')).toBeTruthy()
  })

  it('supports disabled prop preventing contextmenu open', () => {
    render(() => (
      <ContextMenu.Root disabled>
        <ContextMenu.Trigger>Disabled target</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Action</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Disabled target'))
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
