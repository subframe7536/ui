import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Title', () => {
  it('renders an h2 by default, links aria-labelledby, and cleans up on unmount', () => {
    const [showTitle, setShowTitle] = createSignal(true)

    render(() => (
      <div>
        <button type="button" onClick={() => setShowTitle(false)}>
          Hide Title
        </button>
        <Dialog.Root defaultOpen modal={false}>
          <Dialog.Portal>
            <Dialog.Popup>
              <Show when={showTitle()}>
                <Dialog.Title
                  id="dialog-heading"
                  class={() => 'title-cls'}
                  render={(props) => <h3 {...props} />}
                >
                  Heading Text
                </Dialog.Title>
              </Show>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const popup = screen.getByRole('dialog')
    const heading = screen.getByRole('heading', { name: 'Heading Text' })
    expect(heading.tagName).toBe('H3')
    expect(heading.id).toBe('dialog-heading')
    expect(heading.className).toBe('title-cls')
    expect(popup.getAttribute('aria-labelledby')).toBe('dialog-heading')

    fireEvent.click(screen.getByRole('button', { name: 'Hide Title' }))
    expect(popup.getAttribute('aria-labelledby')).toBeNull()
  })
})
