import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> webkit focus retention', () => {
  it('keeps input focused and updates aria-activedescendant while navigating items', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.List>
                  <Menu.Item id="opt-1">One</Menu.Item>
                  <Menu.Item id="opt-2">Two</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox')
    expect(document.activeElement).toBe(input)

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.getAttribute('aria-activedescendant')).toBe('opt-1')
    expect(document.activeElement).toBe(input)

    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.hasAttribute('aria-activedescendant')).toBe(false)
  })
})
