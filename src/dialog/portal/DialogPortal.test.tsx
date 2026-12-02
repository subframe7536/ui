import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Portal', () => {
  it('keeps popup mounted when keepMounted is true and renders into custom container', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    try {
      const { getByTestId } = render(() => (
        <Dialog.Root>
          <Dialog.Portal container={container} keepMounted>
            <Dialog.Popup data-testid="kept-popup">Kept Content</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      const popup = getByTestId('kept-popup')
      expect(container.contains(popup)).toBe(true)
      expect(popup.hasAttribute('data-closed')).toBe(true)
    } finally {
      container.remove()
    }
  })
})
