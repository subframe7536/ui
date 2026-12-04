import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.GroupLabel />', () => {
  it('sets aria-hidden="true" and wires its id to the parent group', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Group>
                <Menu.GroupLabel id="custom-group-label">Section</Menu.GroupLabel>
                <Menu.Item>Item</Menu.Item>
              </Menu.Group>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const label = screen.getByText('Section')
    expect(label.getAttribute('aria-hidden')).toBe('true')
    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom-group-label')
  })
})
