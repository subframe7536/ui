import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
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

  it('does not open when disabled', () => {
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

  it('supports defaultOpen', () => {
    render(() => (
      <ContextMenu.Root defaultOpen>
        <ContextMenu.Trigger>Target</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Open Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    expect(screen.getByRole('menu')).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Open Item' })).toBeTruthy()
  })

  it('supports imperative close via actionsRef', () => {
    let actions: ContextMenu.Root.Actions | undefined
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <ContextMenu.Root
        defaultOpen
        onOpenChange={onOpenChange}
        actionsRef={(a) => {
          actions = a
        }}
      >
        <ContextMenu.Trigger>Target</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    expect(screen.getByRole('menu')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.imperativeAction }),
    )
  })

  it('supports nested submenus and closes submenu on ArrowLeft', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Top Item</ContextMenu.Item>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger>More</ContextMenu.SubmenuTrigger>
                <ContextMenu.Portal>
                  <ContextMenu.Positioner>
                    <ContextMenu.Popup>
                      <ContextMenu.Item>Sub Item</ContextMenu.Item>
                    </ContextMenu.Popup>
                  </ContextMenu.Positioner>
                </ContextMenu.Portal>
              </ContextMenu.SubmenuRoot>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Area'))
    const subTrigger = screen.getByRole('menuitem', { name: 'More' })
    fireEvent.click(subTrigger)
    const subItem = screen.getByRole('menuitem', { name: 'Sub Item' })
    expect(subItem).toBeTruthy()

    fireEvent.keyDown(subItem, { key: 'ArrowLeft' })
    expect(screen.queryByRole('menuitem', { name: 'Sub Item' })).toBeNull()
    expect(screen.getByRole('menuitem', { name: 'Top Item' })).toBeTruthy()
  })

  it('stays open when pressing ArrowLeft on a top-level item', () => {
    render(() => (
      <ContextMenu.Root defaultOpen>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Top Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const item = screen.getByRole('menuitem', { name: 'Top Item' })
    fireEvent.keyDown(item, { key: 'ArrowLeft' })
    expect(screen.getByRole('menu')).toBeTruthy()
  })

  it('closes on outside pointer down', () => {
    render(() => (
      <div>
        <button type="button">Outside</button>
        <ContextMenu.Root>
          <ContextMenu.Trigger>Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      </div>
    ))

    fireEvent.contextMenu(screen.getByText('Area'))
    expect(screen.getByRole('menu')).toBeTruthy()

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }))
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('supports checkbox and radio items inside context menu', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <ContextMenu.Root defaultOpen>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.CheckboxItem onCheckedChange={onCheckedChange}>
                Grid
              </ContextMenu.CheckboxItem>
              <ContextMenu.RadioGroup defaultValue="a" onValueChange={onValueChange}>
                <ContextMenu.RadioItem value="a">A</ContextMenu.RadioItem>
                <ContextMenu.RadioItem value="b">B</ContextMenu.RadioItem>
              </ContextMenu.RadioGroup>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Grid' }))
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())

    fireEvent.click(screen.getByRole('menuitemradio', { name: 'B' }))
    expect(onValueChange).toHaveBeenCalledWith('b', expect.anything())
  })

  it('calls onOpenChangeComplete when opening and closing', async () => {
    const onOpenChangeComplete = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <ContextMenu.Root onOpenChangeComplete={onOpenChangeComplete}>
        <ContextMenu.Trigger>Area</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Area'))
    await new Promise<void>((r) => {
      setTimeout(r, 30)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(true)

    fireEvent.keyDown(document, { key: 'Escape' })
    await new Promise<void>((r) => {
      setTimeout(r, 30)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  describe('prop: collisionAvoidance', () => {
    it('accepts collisionAvoidance config on ContextMenu.Positioner', () => {
      render(() => (
        <ContextMenu.Root defaultOpen>
          <ContextMenu.Trigger>Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner
              data-testid="positioner"
              side="bottom"
              collisionAvoidance={{ side: 'flip', align: 'shift' }}
            >
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const positioner = screen.getByTestId('positioner')
      expect(positioner.hasAttribute('data-side')).toBe(true)
      expect(positioner.hasAttribute('data-align')).toBe(true)
    })

    it('supports collisionAvoidance side none', () => {
      render(() => (
        <ContextMenu.Root defaultOpen>
          <ContextMenu.Trigger>Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner
              data-testid="positioner"
              side="right"
              collisionAvoidance={{ side: 'none', align: 'none' }}
            >
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      expect(screen.getByTestId('positioner').getAttribute('data-side')).toBe('right')
    })
  })
})
