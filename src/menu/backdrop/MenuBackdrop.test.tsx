import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Backdrop />', () => {
  it('renders with role="presentation" and data-open when menu is open', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Backdrop data-testid="backdrop" />
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.getAttribute('data-open')).toBe('')
  })
})
