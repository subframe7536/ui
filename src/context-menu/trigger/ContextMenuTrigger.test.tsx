import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { ContextMenu } from '../index'

describe('<ContextMenu.Trigger />', () => {
  it('applies data-popup-open and data-pressed while open and supports function class/render', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger
          class={(state) => (state.open ? 'ctx-open' : 'ctx-closed')}
          render={(props) => <section {...props} data-testid="ctx-trigger" />}
        >
          Trigger Area
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Inspect</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByTestId('ctx-trigger')
    expect(trigger.tagName).toBe('SECTION')
    expect(trigger.classList.contains('ctx-closed')).toBe(true)
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)

    fireEvent.contextMenu(trigger)
    expect(trigger.classList.contains('ctx-open')).toBe(true)
    expect(trigger.getAttribute('data-popup-open')).toBe('')
    expect(trigger.getAttribute('data-pressed')).toBe('')
  })

  it('opens on touch long press after 500ms', () => {
    vi.useFakeTimers()
    try {
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      vi.advanceTimersByTime(499)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.getByRole('menu')).toBeTruthy()
    } finally {
      vi.useRealTimers()
    }
  })
})
