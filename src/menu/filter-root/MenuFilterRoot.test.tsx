import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> + <Menu.Root />', () => {
  it('filters items by query, navigates with arrows/Enter, and clears via Menu.Clear', () => {
    const onSelect = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Commands</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input placeholder="Search..." />
                <Menu.Clear>Clear</Menu.Clear>
                <Menu.List>
                  <Menu.Item onClick={() => onSelect('Apple')}>Apple</Menu.Item>
                  <Menu.Item onClick={() => onSelect('Banana')}>Banana</Menu.Item>
                  <Menu.Item onClick={() => onSelect('Cherry')}>Cherry</Menu.Item>
                </Menu.List>
                <Menu.Empty>No results</Menu.Empty>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox')
    expect(screen.queryByText('Clear')).toBeNull()
    expect(screen.queryByText('No results')).toBeNull()

    fireEvent.input(input, { target: { value: 'ban' } })
    expect(screen.getByText('Banana').hasAttribute('hidden')).toBe(false)
    expect(screen.getByText('Apple').hasAttribute('hidden')).toBe(true)
    expect(screen.getByText('Clear')).toBeTruthy()

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(screen.getByText('Banana').getAttribute('data-highlighted')).toBe('')
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledWith('Banana')
  })

  it('shows Menu.Empty when no items match and restores items on Clear', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input />
                <Menu.Clear>Reset</Menu.Clear>
                <Menu.List>
                  <Menu.Item>Alpha</Menu.Item>
                  <Menu.Item>Beta</Menu.Item>
                </Menu.List>
                <Menu.Empty>Nothing found</Menu.Empty>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox')
    fireEvent.input(input, { target: { value: 'zzz' } })
    expect(screen.getByRole('status').textContent).toContain('Nothing found')

    fireEvent.click(screen.getByText('Reset'))
    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.getByText('Alpha').hasAttribute('hidden')).toBe(false)
  })
})
