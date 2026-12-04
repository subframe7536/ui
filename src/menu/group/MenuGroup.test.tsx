import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Group />', () => {
  it('renders role="group" labelled by its Menu.GroupLabel', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Group>
                <Menu.GroupLabel>Editing</Menu.GroupLabel>
                <Menu.Item>Undo</Menu.Item>
              </Menu.Group>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const group = screen.getByRole('group')
    const label = screen.getByText('Editing')
    expect(group.getAttribute('aria-labelledby')).toBe(label.id)
  })
})
