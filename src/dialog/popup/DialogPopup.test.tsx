import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Popup', () => {
  it('supports custom initialFocus, finalFocus, and custom title/description IDs', () => {
    let customInput: HTMLInputElement | undefined
    let finalButton: HTMLButtonElement | undefined

    render(() => (
      <div>
        <button
          ref={(el) => {
            finalButton = el
          }}
          type="button"
        >
          Final Target
        </button>
        <Dialog.Root>
          <Dialog.Trigger>Open</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Popup
              id="custom-dialog"
              initialFocus={() => customInput}
              finalFocus={() => finalButton}
            >
              <Dialog.Title id="custom-title">Title</Dialog.Title>
              <Dialog.Description id="custom-desc">Description</Dialog.Description>
              <input
                ref={(el) => {
                  customInput = el
                }}
                aria-label="Custom Input"
              />
              <Dialog.Close>Close</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('dialog')
    expect(popup.id).toBe('custom-dialog')
    expect(popup.getAttribute('aria-labelledby')).toBe('custom-title')
    expect(popup.getAttribute('aria-describedby')).toBe('custom-desc')
    expect(document.activeElement).toBe(customInput)

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(finalButton)
  })

  it('traps Tab and Shift+Tab focus within modal popup and dismisses on outside press', () => {
    render(() => (
      <div>
        <button type="button">Outside</button>
        <Dialog.Root defaultOpen>
          <Dialog.Portal>
            <Dialog.Popup>
              <button type="button">First</button>
              <button type="button">Last</button>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const popup = screen.getByRole('dialog')
    const first = screen.getByRole('button', { name: 'First' })
    const last = screen.getByRole('button', { name: 'Last' })

    last.focus()
    fireEvent.keyDown(popup, { key: 'Tab' })
    expect(document.activeElement).toBe(first)

    fireEvent.keyDown(popup, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(last)

    fireEvent.pointerDown(first, { button: 0, pointerType: 'mouse' })
    expect(screen.getByRole('dialog')).toBeTruthy()

    const outside = document.querySelector('button')!
    fireEvent.pointerDown(outside, { button: 0, pointerType: 'mouse' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('respects initialFocus={false} and finalFocus={false}', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup initialFocus={false} finalFocus={false}>
            <button type="button">Inner Button</button>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    fireEvent.click(trigger)
    expect(document.activeElement).not.toBe(screen.getByRole('button', { name: 'Inner Button' }))

    const closeBtn = screen.getByRole('button', { name: 'Close' })
    closeBtn.focus()
    fireEvent.click(closeBtn)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).not.toBe(trigger)
  })
})
