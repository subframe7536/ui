import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Viewport />', () => {
  it('renders children inside a data-current wrapper', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Viewport data-testid="viewport">
                <Menu.Item>Inside Viewport</Menu.Item>
              </Menu.Viewport>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.querySelector('[data-current]')).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Inside Viewport' })).toBeTruthy()
  })
})
