import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Close', () => {
  it('ignores clicks when disabled or when preventBaseUIHandler is called', () => {
    const { getByRole, queryByRole } = render(() => (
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
            <Dialog.Close nativeButton={false} render={(props) => <span {...props}>Span Close</span>} />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    expect(getByRole('dialog')).toBeTruthy()

    const disabledBtn = getByRole('button', { name: 'Disabled Close' }) as HTMLButtonElement
    expect(disabledBtn.hasAttribute('data-disabled')).toBe(true)
    fireEvent.click(disabledBtn)
    expect(getByRole('dialog')).toBeTruthy()

    fireEvent.click(getByRole('button', { name: 'Prevented Close' }))
    expect(getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(getByRole('button', { name: 'Span Close' }), { key: ' ' })
    expect(queryByRole('dialog')).toBeNull()
  })
})
