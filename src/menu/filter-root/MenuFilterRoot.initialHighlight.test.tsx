import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> autoHighlight', () => {
  it('highlights the first matching item automatically when autoHighlight="always"', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.List>
                  <Menu.Item>First</Menu.Item>
                  <Menu.Item>Second</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByRole('menuitem', { name: 'First' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    const input = screen.getByRole('searchbox')
    fireEvent.input(input, { target: { value: 'sec' } })
    expect(screen.getByRole('menuitem', { name: 'Second' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })
})
