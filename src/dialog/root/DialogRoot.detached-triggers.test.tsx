import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createEffect, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('dialog.Root detached triggers and handle', () => {
  it('opens and closes a dialog from detached triggers with distinct payloads', () => {
    const handle = Dialog.createHandle<string>()

    render(() => (
      <div>
        <Dialog.Trigger handle={handle} id="t1" payload="First Payload">
          Open 1
        </Dialog.Trigger>
        <Dialog.Trigger handle={handle} id="t2" payload="Second Payload">
          Open 2
        </Dialog.Trigger>
        <Dialog.Root handle={handle} modal={false}>
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload}</span>
                <Dialog.Close>Close</Dialog.Close>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
      </div>
    ))

    const t1 = screen.getByRole('button', { name: 'Open 1' })
    const t2 = screen.getByRole('button', { name: 'Open 2' })

    expect(handle.isOpen).toBe(false)
    expect(t1.getAttribute('aria-expanded')).toBe('false')
    expect(t2.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(t1)
    expect(handle.isOpen).toBe(true)
    expect(t1.getAttribute('aria-expanded')).toBe('true')
    expect(t2.getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByTestId('payload').textContent).toBe('First Payload')

    fireEvent.click(t2)
    expect(handle.isOpen).toBe(true)
    expect(t1.getAttribute('aria-expanded')).toBe('false')
    expect(t2.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByTestId('payload').textContent).toBe('Second Payload')

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(handle.isOpen).toBe(false)
    expect(t2.getAttribute('aria-expanded')).toBe('false')
  })

  it('keeps the payload reactive while open', () => {
    const handle = Dialog.createHandle<number>()
    const [count, setCount] = createSignal(1)

    render(() => (
      <div>
        <Dialog.Trigger handle={handle} id="counter" payload={count()}>
          Open
        </Dialog.Trigger>
        <Dialog.Root handle={handle} modal={false}>
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload}</span>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
      </div>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(screen.getByTestId('payload').textContent).toBe('1')

    setCount(2)
    flush()
    expect(screen.getByTestId('payload').textContent).toBe('2')
  })

  it('supports imperative open(triggerId), open(null), openWithPayload(), and close()', () => {
    const handle = Dialog.createHandle<string>()

    render(() => (
      <div>
        <Dialog.Trigger handle={handle} id="t1" payload="Trigger 1">
          Open 1
        </Dialog.Trigger>
        <Dialog.Root handle={handle} modal={false}>
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload ?? 'none'}</span>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
      </div>
    ))

    const t1 = screen.getByRole('button', { name: 'Open 1' })

    handle.open('t1')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(t1.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByTestId('payload').textContent).toBe('Trigger 1')

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)

    handle.openWithPayload('Programmatic')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(t1.getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByTestId('payload').textContent).toBe('Programmatic')

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
  })

  it('ignores openWithPayload() after the root unmounts and keeps the remounted root without payload', () => {
    const handle = Dialog.createHandle<string>()
    const [mounted, setMounted] = createSignal(true)

    render(() => (
      <Show when={mounted()}>
        <Dialog.Root handle={handle} modal={false}>
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload ?? 'empty'}</span>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
      </Show>
    ))

    setMounted(false)
    flush()
    handle.openWithPayload('Stale')
    expect(handle.isOpen).toBe(false)

    setMounted(true)
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports opening from a descendant effect on initial mount', () => {
    const handle = Dialog.createHandle<string>()

    function AutoOpener() {
      createEffect(
        () => true,
        () => {
          handle.openWithPayload('Auto Opened')
        },
      )
      return null
    }

    render(() => (
      <Dialog.Root handle={handle} modal={false}>
        {({ payload }) => (
          <>
            <AutoOpener />
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload}</span>
              </Dialog.Popup>
            </Dialog.Portal>
          </>
        )}
      </Dialog.Root>
    ))

    expect(screen.getByTestId('payload').textContent).toBe('Auto Opened')
  })

  it('hands off control between multiple roots sharing one handle and restores on unmount', () => {
    const handle = Dialog.createHandle<string>()
    const [showSecond, setShowSecond] = createSignal(false)
    const [showFirst, setShowFirst] = createSignal(true)

    render(() => (
      <div>
        <Show when={showFirst()}>
          <Dialog.Root handle={handle} modal={false}>
            <Dialog.Portal>
              <Dialog.Popup data-testid="root-1">Root 1</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </Show>
        <Show when={showSecond()}>
          <Dialog.Root handle={handle} modal={false}>
            <Dialog.Portal>
              <Dialog.Popup data-testid="root-2">Root 2</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </Show>
      </div>
    ))

    setShowSecond(true)
    flush()

    handle.open(null)
    flush()
    expect(screen.getByTestId('root-2')).toBeTruthy()
    expect(screen.queryByTestId('root-1')).toBeNull()

    // Unmounting older root keeps newer root attached.
    setShowFirst(false)
    flush()
    expect(handle.isOpen).toBe(true)

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)

    // Remounting first and then unmounting second restores control to first.
    setShowFirst(true)
    flush()
    setShowSecond(false)
    flush()
    handle.open(null)
    flush()
    expect(screen.getByTestId('root-1')).toBeTruthy()
  })

  it('updates parent nested state each time a handle-backed nested dialog opens and closes', () => {
    const handle = Dialog.createHandle<void>()

    render(() => (
      <div>
        <Dialog.Trigger handle={handle} id="nested-trigger">
          Open Nested
        </Dialog.Trigger>
        <Dialog.Root defaultOpen modal={false}>
          <Dialog.Portal>
            <Dialog.Popup data-testid="parent-popup">
              Parent
              <Dialog.Root handle={handle} modal={false}>
                <Dialog.Portal>
                  <Dialog.Popup data-testid="nested-popup">
                    Nested
                    <Dialog.Close>Close Nested</Dialog.Close>
                  </Dialog.Popup>
                </Dialog.Portal>
              </Dialog.Root>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const parent = screen.getByTestId('parent-popup')
    expect(parent.hasAttribute('data-nested-dialog-open')).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Open Nested' }))
    expect(parent.hasAttribute('data-nested-dialog-open')).toBe(true)
    expect(parent.style.getPropertyValue('--nested-dialogs')).toBe('1')

    fireEvent.click(screen.getByRole('button', { name: 'Close Nested' }))
    expect(parent.hasAttribute('data-nested-dialog-open')).toBe(false)
    expect(parent.style.getPropertyValue('--nested-dialogs')).toBe('')
  })

  it('stops resolving handle-A triggers after the root switches to handle B', () => {
    const handleA = Dialog.createHandle<string>()
    const handleB = Dialog.createHandle<string>()
    const [activeHandle, setActiveHandle] = createSignal(handleA)

    render(() => (
      <div>
        <Dialog.Trigger handle={handleA} id="t-a" payload="A">
          Trigger A
        </Dialog.Trigger>
        <Dialog.Trigger handle={handleB} id="t-b" payload="B">
          Trigger B
        </Dialog.Trigger>
        <Dialog.Root handle={activeHandle()} modal={false}>
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <span data-testid="payload">{payload}</span>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
      </div>
    ))

    setActiveHandle(handleB)
    flush()

    handleA.open('t-a')
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()

    handleB.open('t-b')
    flush()
    expect(screen.getByTestId('payload').textContent).toBe('B')
  })
})
