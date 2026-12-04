import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Positioner />', () => {
  it('applies side, align, data-open, data-rootownerid, and positionMethod', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner data-testid="positioner" side="top" align="end" positionMethod="fixed">
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const pos = screen.getByTestId('positioner')
    expect(pos.getAttribute('data-open')).toBe('')
    expect(pos.getAttribute('data-side')).toBe('top')
    expect(pos.getAttribute('data-align')).toBe('end')
    expect(pos.hasAttribute('data-rootownerid')).toBe(true)
    expect(pos.style.position).toBe('fixed')
  })
})
