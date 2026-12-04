import { render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Toast } from '../index'

describe('toast.Positioner & Toast.Arrow', () => {
  it('renders anchored toast positioner and arrow with side/align data attributes', () => {
    const manager = Toast.createToastManager()
    let anchorEl!: HTMLButtonElement

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <button type="button" ref={(el) => (anchorEl = el)}>
          Copy
        </button>
        <Toast.Viewport>
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Positioner toast={toast} data-testid="positioner">
                <Toast.Root toast={toast} data-testid="anchored-root">
                  <Toast.Arrow data-testid="arrow" />
                  <Toast.Content>
                    <Toast.Title />
                  </Toast.Content>
                </Toast.Root>
              </Toast.Positioner>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    manager.add({
      id: 'copied',
      title: 'Copied',
      positionerProps: {
        anchor: anchorEl,
        side: 'bottom',
        align: 'start',
        sideOffset: 8,
      },
    })
    flush()

    const positioner = screen.getByTestId('positioner')
    const arrow = screen.getByTestId('arrow')

    expect(positioner.getAttribute('role')).toBe('presentation')
    expect(positioner.getAttribute('data-side')).toBe('bottom')
    expect(positioner.getAttribute('data-align')).toBe('start')

    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-side')).toBe('bottom')
    expect(arrow.getAttribute('data-align')).toBe('start')
  })

  it('throws when Toast.Arrow is rendered outside Toast.Positioner', () => {
    expect(() => render(() => <Toast.Arrow />)).toThrow(
      'Base UI: ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>.',
    )
  })
})
