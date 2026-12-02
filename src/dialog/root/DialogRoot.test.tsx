import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Dialog } from '../index'
import type { DialogRootActions, DialogRootChangeEventDetails } from '../index'

describe('Dialog.Root', () => {
  it('opens and closes with aligned ARIA and data attributes', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger>Open Dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop data-testid="backdrop" />
          <Dialog.Viewport>
            <Dialog.Popup>
              <Dialog.Title>Confirm Action</Dialog.Title>
              <Dialog.Description>Are you sure you want to continue?</Dialog.Description>
              <Dialog.Close>Cancel</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open Dialog' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)

    const popup = screen.getByRole('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    expect(popup.getAttribute('aria-modal')).toBe('true')
    expect(popup.hasAttribute('data-open')).toBe(true)

    const title = screen.getByRole('heading', { name: 'Confirm Action' })
    expect(popup.getAttribute('aria-labelledby')).toBe(title.id)
    expect(popup.getAttribute('aria-describedby')).toBeTruthy()

    const closeButton = screen.getByRole('button', { name: 'Cancel' })
    fireEvent.click(closeButton)

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes on Escape and emits Base UI eventDetails with cancel support', () => {
    const reasons: Array<string> = []
    let blockClose = true

    render(() => (
      <Dialog.Root
        onOpenChange={(_open, details: DialogRootChangeEventDetails) => {
          reasons.push(details.reason)
          if (details.reason === 'escape-key' && blockClose) {
            details.cancel()
          }
        }}
      >
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>
            <Dialog.Title>Esc Test</Dialog.Title>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(reasons).toEqual(['trigger-press'])

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(reasons).toEqual(['trigger-press', 'escape-key'])

    blockClose = false
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports event.preventBaseUIHandler() on Trigger', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger
          onClick={(event) => {
            event.preventBaseUIHandler()
          }}
        >
          Blocked Trigger
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Content</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Blocked Trigger' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('tracks nested dialogs and closes only the top dialog on Escape', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="outer-popup">
            <Dialog.Title>Outer</Dialog.Title>
            <Dialog.Root>
              <Dialog.Trigger>Open Inner</Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Popup data-testid="inner-popup">
                  <Dialog.Title>Inner</Dialog.Title>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const outer = screen.getByTestId('outer-popup')
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Open Inner' }))

    const inner = screen.getByTestId('inner-popup')
    expect(inner.hasAttribute('data-nested')).toBe(true)
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(true)
    expect(outer.style.getPropertyValue('--nested-dialogs')).toBe('1')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('inner-popup')).toBeNull()
    expect(screen.getByTestId('outer-popup')).toBeTruthy()
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(false)
    expect(outer.style.getPropertyValue('--nested-dialogs')).toBe('')
  })

  it('supports controlled open, function class/style, ref composition, and render prop', () => {
    const onOpenChange = vi.fn()
    const [open, setOpen] = createSignal(false)
    let capturedTrigger: HTMLButtonElement | undefined

    render(() => (
      <Dialog.Root
        open={open()}
        onOpenChange={(next, details) => {
          onOpenChange(next, details.reason)
          setOpen(next)
        }}
      >
        <Dialog.Trigger
          ref={(el) => {
            capturedTrigger = el
          }}
          class={(state) => ['base-trigger', state.open ? 'trigger-open' : 'trigger-closed']}
          style={(state) => ({ opacity: state.open ? '1' : '0.5' })}
          render={(props) => <button {...props} data-custom-render="yes" />}
        >
          Custom Trigger
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Controlled Body</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Custom Trigger' })
    expect(capturedTrigger).toBe(trigger)
    expect(trigger.getAttribute('data-custom-render')).toBe('yes')
    expect(trigger.className).toContain('base-trigger')
    expect(trigger.className).toContain('trigger-closed')
    expect(trigger.style.opacity).toBe('0.5')

    fireEvent.click(trigger)
    expect(onOpenChange).toHaveBeenCalledWith(true, 'trigger-press')
    expect(trigger.className).toContain('trigger-open')
    expect(trigger.style.opacity).toBe('1')
  })

  it('supports actionsRef.close() with imperative-action reason and onOpenChangeComplete', () => {
    const reasons: Array<string> = []
    const onOpenChangeComplete = vi.fn()
    let actions: DialogRootActions | undefined

    render(() => (
      <Dialog.Root
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(_open, details) => {
          reasons.push(details.reason)
        }}
        onOpenChangeComplete={onOpenChangeComplete}
      >
        <Dialog.Portal>
          <Dialog.Popup>Imperative Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(reasons).toEqual(['imperative-action'])
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  it('supports non-modal, trap-focus, alertdialog role, and disablePointerDismissal', () => {
    render(() => (
      <div>
        <button type="button">Outside</button>
        <Dialog.Root defaultOpen modal="trap-focus" role="alertdialog" disablePointerDismissal>
          <Dialog.Portal>
            <Dialog.Popup>Alert Content</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const popup = screen.getByRole('alertdialog')
    expect(popup.getAttribute('aria-modal')).toBeNull()

    const outside = screen.getByRole('button', { name: 'Outside' })
    fireEvent.pointerDown(outside, {
      button: 0,
      pointerType: 'mouse',
    })
    expect(screen.getByRole('alertdialog')).toBeTruthy()
  })

  it('supports details.allowPropagation() on Escape dismissal', () => {
    const windowListener = vi.fn()
    window.addEventListener('keydown', windowListener)

    try {
      render(() => (
        <Dialog.Root
          defaultOpen
          onOpenChange={(_open, details) => {
            if (details.reason === 'escape-key') {
              details.allowPropagation()
            }
          }}
        >
          <Dialog.Portal>
            <Dialog.Popup>Propagate Escape</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByRole('dialog')).toBeNull()
      expect(windowListener).toHaveBeenCalledTimes(1)
    } finally {
      window.removeEventListener('keydown', windowListener)
    }
  })
})
