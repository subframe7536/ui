import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Dialog } from '../index'

describe('dialog.Portal', () => {
  it('supports keepMounted and custom container', () => {
    const container = document.createElement('div')
    document.body.append(container)

    render(() => (
      <Dialog.Root defaultOpen={false} modal={false}>
        <Dialog.Portal keepMounted container={container}>
          <Dialog.Popup data-testid="kept-popup">Kept in DOM</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const popup = screen.getByTestId('kept-popup')
    expect(container.contains(popup)).toBe(true)
    expect(popup.hasAttribute('data-closed')).toBe(true)
    expect(popup.hasAttribute('hidden')).toBe(true)

    container.remove()
  })

  it('throws a descriptive error when a portaled part is rendered without <Dialog.Portal>', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    try {
      expect(() =>
        render(() => (
          <Dialog.Root open>
            <Dialog.Viewport />
          </Dialog.Root>
        )),
      ).toThrow(
        '@subf/ui: DialogPortalContext is missing. Ensure it is rendered within <DialogPortalProvider>.',
      )
    } finally {
      errorSpy.mockRestore()
    }
  })
})
