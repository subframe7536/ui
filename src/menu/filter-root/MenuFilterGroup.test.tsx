import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Group /> inside filterable menu', () => {
  it('hides groups whose items are all filtered out and restores them when query clears', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Group data-testid="fruits">
                    <Menu.GroupLabel>Fruits</Menu.GroupLabel>
                    <Menu.Item>Apple</Menu.Item>
                    <Menu.Item>Banana</Menu.Item>
                  </Menu.Group>
                  <Menu.Group data-testid="veggies">
                    <Menu.GroupLabel>Vegetables</Menu.GroupLabel>
                    <Menu.Item>Carrot</Menu.Item>
                  </Menu.Group>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    expect(screen.getByTestId('fruits').hasAttribute('hidden')).toBe(false)
    expect(screen.getByTestId('veggies').hasAttribute('hidden')).toBe(false)

    fireEvent.input(input, { target: { value: 'car' } })
    expect(screen.getByTestId('fruits').hasAttribute('hidden')).toBe(true)
    expect(screen.getByTestId('veggies').hasAttribute('hidden')).toBe(false)

    fireEvent.input(input, { target: { value: '' } })
    expect(screen.getByTestId('fruits').hasAttribute('hidden')).toBe(false)
    expect(screen.getByTestId('veggies').hasAttribute('hidden')).toBe(false)
  })

  it('keeps groups visible when filter={null} disables built-in filtering', () => {
    render(() => (
      <Menu.FilterProvider filter={null}>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Group data-testid="fruits">
                    <Menu.GroupLabel>Fruits</Menu.GroupLabel>
                    <Menu.Item>Apple</Menu.Item>
                  </Menu.Group>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.input(input, { target: { value: 'zzz' } })
    expect(screen.getByTestId('fruits').hasAttribute('hidden')).toBe(false)
    expect(screen.getByRole('menuitem', { name: 'Apple' })).toBeTruthy()
  })

  it('hides all groups and shows Menu.Empty when no items match across any group', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.Empty>No matches</Menu.Empty>
                <Menu.List>
                  <Menu.Group data-testid="g1">
                    <Menu.Item>Alpha</Menu.Item>
                  </Menu.Group>
                  <Menu.Group data-testid="g2">
                    <Menu.Item>Beta</Menu.Item>
                  </Menu.Group>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'xyz' },
    })
    expect(screen.getByTestId('g1').hasAttribute('hidden')).toBe(true)
    expect(screen.getByTestId('g2').hasAttribute('hidden')).toBe(true)
    expect(screen.getByRole('status').textContent).toBe('No matches')
  })
})
