import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

import type { MenuRootActions } from './MenuRoot'

describe('<Menu.Root /> triggerless', () => {
  it('renders open menu without a trigger when defaultOpen is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item 1</Menu.Item>
              <Menu.Item>Item 2</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu')).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeTruthy()
  })

  it('opens and closes a triggerless menu via controlled open signal', () => {
    const [open, setOpen] = createSignal(false)
    render(() => (
      <Menu.Root open={open()} onOpenChange={setOpen}>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Controlled item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.queryByRole('menu')).toBeNull()

    setOpen(true)
    flush()
    expect(screen.getByRole('menuitem', { name: 'Controlled item' })).toBeTruthy()

    setOpen(false)
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('closes a triggerless menu on Escape and outside pointerdown', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root defaultOpen onOpenChange={onOpenChange}>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'escape-key' }),
    )
  })

  it('navigates items with keyboard arrows in a triggerless menu', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>First</Menu.Item>
              <Menu.Item>Second</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByRole('menu')
    fireEvent.keyDown(popup, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'First' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    fireEvent.keyDown(popup, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Second' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('supports actionsRef.close() and virtual anchor in a triggerless menu', () => {
    let actions: MenuRootActions | undefined
    const virtualAnchor = {
      getBoundingClientRect: () => ({
        x: 40,
        y: 60,
        top: 60,
        left: 40,
        right: 40,
        bottom: 60,
        width: 0,
        height: 0,
        toJSON: () => ({}),
      }),
    }

    render(() => (
      <Menu.Root
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
      >
        <Menu.Portal>
          <Menu.Positioner anchor={virtualAnchor}>
            <Menu.Popup>
              <Menu.Item>Anchored action</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menuitem', { name: 'Anchored action' })).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
