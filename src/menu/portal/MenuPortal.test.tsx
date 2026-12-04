import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Portal />', () => {
  it('mounts into a custom container and supports keepMounted', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    try {
      render(() => (
        <Menu.Root defaultOpen={false}>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal container={container} keepMounted>
            <Menu.Positioner data-testid="pos">
              <Menu.Popup>
                <Menu.Item>Kept</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))

      const pos = screen.getByTestId('pos')
      expect(container.contains(pos)).toBe(true)
      expect(pos.hasAttribute('hidden')).toBe(true)
    } finally {
      container.remove()
    }
  })
})
