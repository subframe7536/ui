import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Popover } from '../index'
import type { PopoverRootActions, PopoverRootChangeEventDetails } from '../index'

describe('popover.Root', () => {
  it('opens and closes with aligned ARIA and data attributes', () => {
    render(() => (
      <Popover.Root>
        <Popover.Trigger>Open Popover</Popover.Trigger>
        <Popover.Portal>
          <Popover.Backdrop data-testid="backdrop" />
          <Popover.Positioner data-testid="positioner">
            <Popover.Popup>
              <Popover.Title>Notifications</Popover.Title>
              <Popover.Description>You are all caught up.</Popover.Description>
              <Popover.Close>Close</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open Popover' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)

    const popup = screen.getByRole('dialog')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.getAttribute('aria-labelledby')).toBe(
      screen.getByRole('heading', { name: 'Notifications' }).id,
    )
    expect(popup.getAttribute('aria-describedby')).toBe(
      screen.getByText('You are all caught up.').id,
    )
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)
    expect(trigger.hasAttribute('data-pressed')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
  })

  it('supports defaultOpen and controlled open state', () => {
    const [open, setOpen] = createSignal(true)
    const onOpenChange = vi.fn<(...args: Array<any>) => any>(
      (next: boolean, _details: PopoverRootChangeEventDetails) => setOpen(next),
    )

    render(() => (
      <Popover.Root open={open()} onOpenChange={onOpenChange}>
        <Popover.Trigger>Toggle</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Controlled content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }))
    expect(onOpenChange).toHaveBeenCalledTimes(1)
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
    expect(onOpenChange.mock.calls[0]?.[1].reason).toBe(REASONS.triggerPress)
    expect(screen.queryByRole('dialog')).toBeNull()

    setOpen(true)
    flush()
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('dismisses on Escape key and outside pointer press', () => {
    const reasons: Array<string> = []

    render(() => (
      <div>
        <button>Outside</button>
        <Popover.Root
          onOpenChange={(_next, details) => {
            reasons.push(details.reason)
          }}
        >
          <Popover.Trigger>Open</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup>Popover body</Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(reasons.at(-1)).toBe(REASONS.escapeKey)

    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    const outside = screen.getByRole('button', { name: 'Outside' })
    fireEvent.pointerDown(outside, { button: 0, pointerType: 'mouse' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(reasons.at(-1)).toBe(REASONS.outsidePress)
  })

  it('cancels open/close when details.cancel() is called in onOpenChange', () => {
    render(() => (
      <Popover.Root
        defaultOpen
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen && details.reason === REASONS.escapeKey) {
            details.cancel()
          }
        }}
      >
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Sticky popover</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('supports actionsRef.close(), preventUnmountOnClose(), and actionsRef.unmount()', () => {
    let actions: PopoverRootActions | undefined
    const onComplete = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Popover.Root
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen) {
            details.preventUnmountOnClose()
          }
        }}
        onOpenChangeComplete={onComplete}
      >
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Delayed unmount</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    actions?.close()
    flush()

    // Popup remains mounted with data-closed until actions.unmount() is called.
    const popup = screen.getByRole('dialog')
    expect(popup.hasAttribute('data-closed')).toBe(true)
    expect(onComplete).not.toHaveBeenCalledWith(false)

    actions?.unmount()
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(onComplete).toHaveBeenCalledWith(false)
  })

  it('hides outside elements from assistive tech when modal={true}', () => {
    render(() => (
      <div>
        <button data-testid="outside">Outside</button>
        <Popover.Root modal>
          <Popover.Trigger>Open Modal</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup>
                <Popover.Close>Close</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    ))

    const outside = screen.getByTestId('outside')
    fireEvent.click(screen.getByRole('button', { name: 'Open Modal' }))
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(outside.closest('[aria-hidden="true"]')).not.toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(outside.closest('[aria-hidden="true"]')).toBeNull()
  })

  it('keeps accessible title and description IDs in sync when parts toggle', () => {
    const [showTitle, setShowTitle] = createSignal(true)
    const [showDesc, setShowDesc] = createSignal(true)

    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Show when={showTitle()}>
                <Popover.Title id="pop-title">Title</Popover.Title>
              </Show>
              <Show when={showDesc()}>
                <Popover.Description id="pop-desc">Desc</Popover.Description>
              </Show>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const popup = screen.getByRole('dialog')
    expect(popup.getAttribute('aria-labelledby')).toBe('pop-title')
    expect(popup.getAttribute('aria-describedby')).toBe('pop-desc')

    setShowTitle(false)
    flush()
    expect(popup.hasAttribute('aria-labelledby')).toBe(false)

    setShowDesc(false)
    flush()
    expect(popup.hasAttribute('aria-describedby')).toBe(false)
  })
})
