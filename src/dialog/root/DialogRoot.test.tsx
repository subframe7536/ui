import { fireEvent, render } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Dialog } from '../index'
import type { DialogRootChangeEventDetails } from '../index'

describe('Dialog', () => {
  it('opens and closes with aligned ARIA and data attributes', () => {
    const { getByRole, queryByRole } = render(() => (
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

    const trigger = getByRole('button', { name: 'Open Dialog' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
    expect(queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)

    const popup = getByRole('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    expect(popup.getAttribute('aria-modal')).toBe('true')
    expect(popup.hasAttribute('data-open')).toBe(true)

    const title = getByRole('heading', { name: 'Confirm Action' })
    expect(popup.getAttribute('aria-labelledby')).toBe(title.id)
    expect(popup.getAttribute('aria-describedby')).toBeTruthy()

    const closeButton = getByRole('button', { name: 'Cancel' })
    fireEvent.click(closeButton)

    expect(queryByRole('dialog')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes on Escape and emits Base UI eventDetails with cancel support', () => {
    const reasons: Array<string> = []
    let blockClose = true

    const { getByRole, queryByRole } = render(() => (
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

    fireEvent.click(getByRole('button', { name: 'Open' }))
    expect(getByRole('dialog')).toBeTruthy()
    expect(reasons).toEqual(['trigger-press'])

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(getByRole('dialog')).toBeTruthy()
    expect(reasons).toEqual(['trigger-press', 'escape-key'])

    blockClose = false
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(queryByRole('dialog')).toBeNull()
  })

  it('supports event.preventBaseUIHandler() on Trigger', () => {
    const { getByRole, queryByRole } = render(() => (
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

    fireEvent.click(getByRole('button', { name: 'Blocked Trigger' }))
    expect(queryByRole('dialog')).toBeNull()
  })

  it('tracks nested dialogs and closes only the top dialog on Escape', () => {
    const { getByRole, getByTestId, queryByTestId } = render(() => (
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

    const outer = getByTestId('outer-popup')
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(false)

    fireEvent.click(getByRole('button', { name: 'Open Inner' }))

    const inner = getByTestId('inner-popup')
    expect(inner.hasAttribute('data-nested')).toBe(true)
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(true)
    expect(outer.style.getPropertyValue('--nested-dialogs')).toBe('1')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(queryByTestId('inner-popup')).toBeNull()
    expect(getByTestId('outer-popup')).toBeTruthy()
    expect(outer.hasAttribute('data-nested-dialog-open')).toBe(false)
  })

  it('supports controlled open, function class, and function render prop', () => {
    const onOpenChange = vi.fn()
    const [open, setOpen] = createSignal(false)

    const { getByRole } = render(() => (
      <Dialog.Root
        open={open()}
        onOpenChange={(next, details) => {
          onOpenChange(next, details.reason)
          setOpen(next)
        }}
      >
        <Dialog.Trigger
          class={(state) => (state.open ? 'trigger-open' : 'trigger-closed')}
          render={(props) => <button {...props} data-custom-render="yes" />}
        >
          Custom Trigger
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>Controlled Body</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = getByRole('button', { name: 'Custom Trigger' })
    expect(trigger.getAttribute('data-custom-render')).toBe('yes')
    expect(trigger.className).toContain('trigger-closed')

    fireEvent.click(trigger)
    expect(onOpenChange).toHaveBeenCalledWith(true, 'trigger-press')
    expect(trigger.className).toContain('trigger-open')
  })
})
