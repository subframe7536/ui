import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Group /> inside FilterProvider', () => {
  it('hides groups when none of their items match the query', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.List>
                  <Menu.Group data-testid="fruits">
                    <Menu.GroupLabel>Fruits</Menu.GroupLabel>
                    <Menu.Item>Apple</Menu.Item>
                  </Menu.Group>
                  <Menu.Group data-testid="veggies">
                    <Menu.GroupLabel>Veggies</Menu.GroupLabel>
                    <Menu.Item>Carrot</Menu.Item>
                  </Menu.Group>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox')
    fireEvent.input(input, { target: { value: 'car' } })

    expect(screen.getByTestId('fruits').hasAttribute('hidden')).toBe(true)
    expect(screen.getByTestId('veggies').hasAttribute('hidden')).toBe(false)
  })
})
