import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Popup />', () => {
  it('renders role="menu", supports horizontal aria-orientation, and respects finalFocus', () => {
    let customFocusTarget: HTMLButtonElement | undefined
    render(() => (
      <div>
        <button
          type="button"
          ref={(el) => {
            customFocusTarget = el
          }}
        >
          Final Target
        </button>
        <Menu.Root orientation="horizontal">
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup finalFocus={() => customFocusTarget}>
                <Menu.Item>Left</Menu.Item>
                <Menu.Item>Right</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('aria-orientation')).toBe('horizontal')
    expect(popup.getAttribute('data-open')).toBe('')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(document.activeElement).toBe(customFocusTarget)
  })
})
