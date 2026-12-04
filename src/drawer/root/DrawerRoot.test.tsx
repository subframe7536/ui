import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Drawer } from '../index'
import type { DrawerRootActions, DrawerRootChangeEventDetails } from '../index'

afterEach(cleanup)

describe('drawer.Root', () => {
  it('opens and closes uncontrolled via Trigger, Close, Escape, and outside press', () => {
    render(() => (
      <Drawer.Root>
        <Drawer.Trigger>Open drawer</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop data-testid="backdrop" />
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">
              <Drawer.Title>Drawer Title</Drawer.Title>
              <Drawer.Description>Drawer Description</Drawer.Description>
              <Drawer.Close>Close</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open drawer' })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)

    const popup = screen.getByRole('dialog')
    expect(popup).toBeTruthy()
    expect(popup.getAttribute('aria-modal')).toBe('true')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.getAttribute('data-swipe-direction')).toBe('down')

    const title = screen.getByText('Drawer Title')
    const desc = screen.getByText('Drawer Description')
    expect(popup.getAttribute('aria-labelledby')).toBe(title.id)
    expect(popup.getAttribute('aria-describedby')).toBe(desc.id)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    // Re-open and dismiss with Escape
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()

    // Re-open and dismiss with outside press
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.pointerDown(document.body, { button: 0, pointerId: 1, pointerType: 'mouse' })
    fireEvent.pointerUp(document.body, { button: 0, pointerId: 1, pointerType: 'mouse' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('respects controlled open, onOpenChange details, and eventDetails.cancel()', () => {
    const reasons: Array<string> = []
    let cancelNext = false

    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Root
        open={open()}
        onOpenChange={(nextOpen, details: DrawerRootChangeEventDetails) => {
          reasons.push(details.reason)
          if (cancelNext) {
            details.cancel()
            return
          }
          setOpen(nextOpen)
        }}
      >
        <Drawer.Trigger>Open</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup>
              <Drawer.Close>Close</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(open()).toBe(true)
    expect(reasons).toEqual(['trigger-press'])

    cancelNext = true
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(open()).toBe(true)
    expect(reasons).toEqual(['trigger-press', 'escape-key'])

    cancelNext = false
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(open()).toBe(false)
    expect(reasons).toEqual(['trigger-press', 'escape-key', 'close-press'])
  })

  it('prevents outside dismissal when disablePointerDismissal is true', () => {
    render(() => (
      <Drawer.Root defaultOpen disablePointerDismissal>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup>Content</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.pointerDown(document.body, { button: 0, pointerId: 1, pointerType: 'mouse' })
    fireEvent.pointerUp(document.body, { button: 0, pointerId: 1, pointerType: 'mouse' })
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('supports actionsRef.close()', () => {
    let actions: DrawerRootActions | undefined

    render(() => (
      <Drawer.Root defaultOpen actionsRef={(a) => (actions = a)}>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup>Content</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports detached triggers with Drawer.createHandle() and payloads', () => {
    const handle = Drawer.createHandle<{ label: string }>()

    render(() => (
      <>
        <Drawer.Trigger id="trigger-a" handle={handle} payload={{ label: 'Alpha' }}>
          Open Alpha
        </Drawer.Trigger>
        <Drawer.Trigger id="trigger-b" handle={handle} payload={{ label: 'Beta' }}>
          Open Beta
        </Drawer.Trigger>
        <Drawer.Root handle={handle}>
          {({ payload }) => (
            <Drawer.Portal>
              <Drawer.Viewport>
                <Drawer.Popup>
                  <Drawer.Title>{payload?.label ?? 'None'}</Drawer.Title>
                  <Drawer.Close>Close</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          )}
        </Drawer.Root>
      </>
    ))

    expect(handle.isOpen).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Open Alpha' }))
    expect(handle.isOpen).toBe(true)
    expect(screen.getByText('Alpha')).toBeTruthy()

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()

    handle.open('trigger-b')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByText('Beta')).toBeTruthy()

    handle.openWithPayload({ label: 'Imperative' })
    flush()
    expect(screen.getByText('Imperative')).toBeTruthy()
  })

  it('resets the active snap point when closing and respects canceled close', () => {
    const onSnapPointChange = vi.fn<(...args: Array<any>) => any>()
    let cancelClose = true

    render(() => (
      <Drawer.Root
        defaultOpen
        snapPoints={[0.4, 1]}
        defaultSnapPoint={0.4}
        onSnapPointChange={onSnapPointChange}
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen && cancelClose) {
            details.cancel()
          }
        }}
      >
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup>
              <Drawer.Close>Close</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    // Canceled close should not reset snap point
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onSnapPointChange).not.toHaveBeenCalled()

    // Allowed close resets snap point to defaultSnapPoint
    cancelClose = false
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onSnapPointChange).toHaveBeenCalledWith(
      0.4,
      expect.objectContaining({ reason: 'close-press' }),
    )
  })

  it('throws a descriptive error when Drawer parts are rendered outside Drawer.Root', () => {
    expect(() => render(() => <Drawer.Backdrop />)).toThrow(/Dialog|Drawer/)
  })
})
