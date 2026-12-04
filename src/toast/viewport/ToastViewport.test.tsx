import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Toast } from '../index'

describe('toast.Viewport & Toast.Portal', () => {
  it('renders ARIA live region defaults and high-priority alert live region', () => {
    const manager = Toast.createToastManager()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <Toast.Portal>
          <Toast.Viewport data-testid="viewport">
            <For each={Toast.useToastManager().toasts}>
              {(toast) => (
                <Toast.Root toast={toast}>
                  <Toast.Title />
                  <Toast.Description />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
        </Toast.Portal>
      </Toast.Provider>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.getAttribute('role')).toBe('region')
    expect(viewport.getAttribute('tabindex')).toBe('-1')
    expect(viewport.getAttribute('aria-live')).toBe('polite')
    expect(viewport.getAttribute('aria-atomic')).toBe('false')
    expect(viewport.getAttribute('aria-relevant')).toBe('additions text')
    expect(viewport.getAttribute('aria-label')).toBe('Notifications')

    manager.add({
      id: 'urgent',
      title: 'Urgent Alert',
      description: 'Immediate action needed',
      priority: 'high',
    })
    flush()

    const alertRegion = screen.getByRole('alert')
    expect(alertRegion.getAttribute('aria-atomic')).toBe('true')
    expect(alertRegion.textContent).toContain('Urgent Alert')
    expect(alertRegion.textContent).toContain('Immediate action needed')
  })

  it('moves focus to viewport on F6 and restores previous focus on second F6', () => {
    const manager = Toast.createToastManager()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <button type="button" data-testid="trigger">
          Trigger
        </button>
        <Toast.Viewport data-testid="viewport">
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Root toast={toast}>
                <Toast.Title />
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    manager.add({ id: 'f6-toast', title: 'Hotkey Toast' })
    flush()

    const trigger = screen.getByTestId('trigger')
    const viewport = screen.getByTestId('viewport')

    trigger.focus()
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(window, { key: 'F6' })
    expect(document.activeElement).toBe(viewport)

    fireEvent.keyDown(viewport, { key: 'F6' })
    expect(document.activeElement).toBe(trigger)
  })
})
