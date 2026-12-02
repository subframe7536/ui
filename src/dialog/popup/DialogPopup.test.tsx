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
})
