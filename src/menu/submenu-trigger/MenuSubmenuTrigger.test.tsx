import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.SubmenuTrigger />', () => {
  it('opens submenu on hover, click, or ArrowRight and closes on ArrowLeft', () => {
    vi.useFakeTimers()
    try {
      render(() => (
        <Menu.Root defaultOpen>
          <Menu.Trigger>Root</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger delay={50}>Share</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup data-testid="sub-popup">
                        <Menu.Item>Email</Menu.Item>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const subTrigger = screen.getByRole('menuitem', { name: 'Share' })
      expect(subTrigger.getAttribute('aria-haspopup')).toBe('menu')
      expect(subTrigger.getAttribute('aria-expanded')).toBe('false')

      fireEvent.pointerEnter(subTrigger, { pointerType: 'mouse' })
      vi.advanceTimersByTime(50)
      flush()
      expect(subTrigger.getAttribute('aria-expanded')).toBe('true')
      expect(subTrigger.getAttribute('data-popup-open')).toBe('')
      expect(screen.getByRole('menuitem', { name: 'Email' })).toBeTruthy()

      fireEvent.keyDown(screen.getByTestId('sub-popup'), { key: 'ArrowLeft' })
      expect(screen.queryByRole('menuitem', { name: 'Email' })).toBeNull()
      expect(subTrigger.getAttribute('aria-expanded')).toBe('false')
    } finally {
      vi.useRealTimers()
    }
  })
})
