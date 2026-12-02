import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Description', () => {
  it('renders a paragraph, links aria-describedby, and cleans up on unmount', () => {
    const [showDesc, setShowDesc] = createSignal(true)

    render(() => (
      <div>
        <button type="button" onClick={() => setShowDesc(false)}>
          Hide Desc
        </button>
        <Dialog.Root defaultOpen modal={false}>
          <Dialog.Portal>
            <Dialog.Popup>
              <Show when={showDesc()}>
                <Dialog.Description id="dialog-desc" class={() => 'desc-cls'}>
                  Details here
                </Dialog.Description>
              </Show>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const popup = screen.getByRole('dialog')
    const desc = screen.getByText('Details here')
    expect(desc.tagName).toBe('P')
    expect(desc.id).toBe('dialog-desc')
    expect(desc.className).toBe('desc-cls')
    expect(popup.getAttribute('aria-describedby')).toBe('dialog-desc')

    fireEvent.click(screen.getByRole('button', { name: 'Hide Desc' }))
    expect(popup.getAttribute('aria-describedby')).toBeNull()
  })
})
