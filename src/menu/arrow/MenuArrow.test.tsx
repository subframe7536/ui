import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Arrow />', () => {
  it('renders with aria-hidden, data-open, data-side, and data-align', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner side="right" align="start">
            <Menu.Popup>
              <Menu.Arrow data-testid="arrow" />
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const arrow = screen.getByTestId('arrow')
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-open')).toBe('')
    expect(arrow.getAttribute('data-side')).toBe('right')
    expect(arrow.getAttribute('data-align')).toBe('start')
  })
})
