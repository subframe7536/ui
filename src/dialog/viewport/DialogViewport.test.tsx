import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Dialog } from '../index'

describe('Dialog.Viewport', () => {
  it('exposes open and nested data attributes and supports functional class/render', () => {
    render(() => (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Viewport
            data-testid="outer-viewport"
            class={(state) => (state.nestedDialogOpen ? 'has-nested' : 'no-nested')}
            render={(props) => <div {...props} data-custom="viewport" />}
          >
            <Dialog.Popup>
              <Dialog.Root>
                <Dialog.Trigger>Open Nested</Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Viewport data-testid="inner-viewport">
                    <Dialog.Popup>Inner</Dialog.Popup>
                  </Dialog.Viewport>
                </Dialog.Portal>
              </Dialog.Root>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const outerViewport = screen.getByTestId('outer-viewport')
    expect(outerViewport.getAttribute('role')).toBe('presentation')
    expect(outerViewport.getAttribute('data-custom')).toBe('viewport')
    expect(outerViewport.hasAttribute('data-open')).toBe(true)
    expect(outerViewport.hasAttribute('data-nested')).toBe(false)
    expect(outerViewport.hasAttribute('data-nested-dialog-open')).toBe(false)
    expect(outerViewport.className).toBe('no-nested')

    fireEvent.click(screen.getByRole('button', { name: 'Open Nested' }))

    const innerViewport = screen.getByTestId('inner-viewport')
    expect(innerViewport.hasAttribute('data-open')).toBe(true)
    expect(innerViewport.hasAttribute('data-nested')).toBe(true)
    expect(outerViewport.hasAttribute('data-nested-dialog-open')).toBe(true)
    expect(outerViewport.className).toBe('has-nested')
  })
})
