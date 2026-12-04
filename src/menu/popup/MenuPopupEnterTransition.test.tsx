import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Popup /> enter transition', () => {
  it('sets data-open and data-instant="click" when opened via trigger click', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Item</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.getAttribute('data-instant')).toBe('click')
  })
})
