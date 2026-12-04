import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Trigger />', () => {
  it('sets ARIA attributes and data-popup-open/data-pressed/data-disabled', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger class={(s) => (s.open ? 'open' : 'closed')}>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Edit</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Actions' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.classList.contains('closed')).toBe(true)

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('data-popup-open')).toBe('')
    expect(trigger.getAttribute('data-pressed')).toBe('')
    expect(trigger.getAttribute('aria-controls')).toBe(screen.getByRole('menu').id)
    expect(trigger.classList.contains('open')).toBe(true)
  })

  it('opens on hover when openOnHover is enabled', () => {
    vi.useFakeTimers()
    try {
      render(() => (
        <Menu.Root>
          <Menu.Trigger openOnHover delay={50}>
            Hover me
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>One</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const trigger = screen.getByRole('button', { name: 'Hover me' })
      fireEvent.pointerEnter(trigger, { pointerType: 'mouse' })
      vi.advanceTimersByTime(50)
      flush()
      expect(screen.getByRole('menu')).toBeTruthy()
    } finally {
      vi.useRealTimers()
    }
  })

  it('respects disabled prop and non-native render', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger disabled nativeButton={false} render={(props) => <div {...props} />}>
          Disabled Trigger
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Disabled Trigger' })
    expect(trigger.getAttribute('aria-disabled')).toBe('true')
    expect(trigger.getAttribute('data-disabled')).toBe('')
    fireEvent.click(trigger)
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
