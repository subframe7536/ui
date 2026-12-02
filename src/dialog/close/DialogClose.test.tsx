import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Close', () => {
  it('ignores clicks when disabled or when preventBaseUIHandler is called', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup>
            <Dialog.Close disabled>Disabled Close</Dialog.Close>
            <Dialog.Close
              onClick={(event) => {
                event.preventBaseUIHandler()
              }}
            >
              Prevented Close
            </Dialog.Close>
            <Dialog.Close
              nativeButton={false}
              render={(props) => <span {...props}>Span Close</span>}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()

    const disabledBtn = screen.getByRole('button', { name: 'Disabled Close' }) as HTMLButtonElement
    expect(disabledBtn.hasAttribute('data-disabled')).toBe(true)
    fireEvent.click(disabledBtn)
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Prevented Close' }))
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(screen.getByRole('button', { name: 'Span Close' }), { key: ' ' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
