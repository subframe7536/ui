import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

import { createMenuHandle } from './MenuHandle'

describe('menu handle / store', () => {
  it('opens and closes imperatively via handle', () => {
    const handle = createMenuHandle<{ label: string }>()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="t1" payload={{ label: 'Alpha' }}>
          Open Alpha
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          {({ payload }) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>{payload?.label ?? 'None'}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </div>
    ))

    expect(handle.isOpen).toBe(false)
    handle.open('t1')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'Alpha' })).toBeTruthy()

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('switches payloads when opening different registered triggers imperatively', () => {
    const handle = createMenuHandle<{ label: string }>()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="first" payload={{ label: 'First' }}>
          First
        </Menu.Trigger>
        <Menu.Trigger handle={handle} id="second" payload={{ label: 'Second' }}>
          Second
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          {({ payload }) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>{payload?.label ?? 'Empty'}</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </div>
    ))

    handle.open('first')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'First' })).toBeTruthy()

    handle.open('second')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'Second' })).toBeTruthy()
  })

  it('opens with null trigger id when no trigger is specified', () => {
    const handle = createMenuHandle<string>()
    render(() => (
      <Menu.Root handle={handle}>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Triggerless via handle</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    handle.open(null)
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'Triggerless via handle' })).toBeTruthy()
  })

  it('opens with an arbitrary payload via openWithPayload', () => {
    const handle = createMenuHandle<{ title: string }>()
    render(() => (
      <Menu.Root handle={handle}>
        {({ payload }) => (
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>{payload?.title ?? 'Default'}</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        )}
      </Menu.Root>
    ))

    handle.openWithPayload({ title: 'Injected' })
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('menuitem', { name: 'Injected' })).toBeTruthy()
  })

  it('is a no-op when calling close() or open() while detached', () => {
    const handle = createMenuHandle()
    expect(handle.isOpen).toBe(false)
    expect(() => handle.close()).not.toThrow()
    expect(() => handle.open(null)).not.toThrow()
    expect(handle.isOpen).toBe(false)
  })

  it('syncs handle.isOpen when trigger is clicked directly by the user', () => {
    const handle = createMenuHandle()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="click-t">
          Click trigger
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Action</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    ))

    const trigger = screen.getByRole('button', { name: 'Click trigger' })
    fireEvent.click(trigger)
    expect(handle.isOpen).toBe(true)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(handle.isOpen).toBe(false)
  })

  it('invokes onOpenChange with imperative-action reason when opened via handle', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    const handle = createMenuHandle()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="imp-t">
          Open
        </Menu.Trigger>
        <Menu.Root handle={handle} onOpenChange={onOpenChange}>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>One</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    ))

    handle.open('imp-t')
    flush()
    expect(onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'imperative-action' }),
    )

    handle.close()
    flush()
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'imperative-action' }),
    )
  })

  it('exposes trigger element and payload accessor via handle.getTrigger after mount', () => {
    const handle = createMenuHandle<{ count: number }>()
    render(() => (
      <div>
        <Menu.Trigger handle={handle} id="meta-t" payload={{ count: 42 }}>
          Meta
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Item</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    ))

    const entry = handle.getTrigger('meta-t')
    expect(entry).toBeDefined()
    expect(entry?.payload()).toEqual({ count: 42 })
    expect(entry?.element()).toBe(screen.getByRole('button', { name: 'Meta' }))
  })

  it('unregisters triggers on unmount', () => {
    const handle = createMenuHandle()
    const { unmount } = render(() => (
      <div>
        <Menu.Trigger handle={handle} id="temp-t">
          Temp
        </Menu.Trigger>
        <Menu.Root handle={handle}>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Item</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    ))

    expect(handle.getTrigger('temp-t')).toBeDefined()
    unmount()
    expect(handle.getTrigger('temp-t')).toBeUndefined()
  })

  it('supports Menu.createHandle() static factory alias and exposes activeRoot accessor', () => {
    const handle = Menu.createHandle<string>()
    expect(handle.isOpen).toBe(false)
    expect(handle.activeRoot()).toBeUndefined()
  })
})
