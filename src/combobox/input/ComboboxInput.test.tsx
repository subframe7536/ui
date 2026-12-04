import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

const ITEMS = ['Alpha', 'Beta', 'Gamma']

describe('<Combobox.Input />', () => {
  it('sets combobox ARIA attributes and navigates with keyboard', () => {
    const onItemHighlighted = vi.fn<(...args: Array<any>) => any>()
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root
        items={ITEMS}
        onItemHighlighted={onItemHighlighted}
        onValueChange={onValueChange}
      >
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.getAttribute('aria-autocomplete')).toBe('list')
    expect(input.getAttribute('aria-expanded')).toBe('false')

    // Open with ArrowDown
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('listbox')).toBeTruthy()

    // Highlight first item
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    const alpha = screen.getByRole('option', { name: 'Alpha' })
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
    expect(input.getAttribute('aria-activedescendant')).toBe(alpha.id)

    // Move to second item and select with Enter
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    const beta = screen.getByRole('option', { name: 'Beta' })
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onValueChange).toHaveBeenCalledWith(
      'Beta',
      expect.objectContaining({ reason: 'item-press' }),
    )
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('closes popup on Escape key', () => {
    render(() => (
      <Combobox.Root items={ITEMS} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const input = screen.getByRole('combobox')
    expect(screen.getByRole('listbox')).toBeTruthy()
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('supports function class, style, and render prop', () => {
    render(() => (
      <Combobox.Root items={ITEMS} disabled>
        <Combobox.Input
          class={(state) => (state.disabled ? 'is-disabled' : 'is-enabled')}
          style={(state) => ({ opacity: state.disabled ? '0.5' : '1' })}
        />
      </Combobox.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.className).toBe('is-disabled')
    expect(input.style.opacity).toBe('0.5')
    expect(input.hasAttribute('data-disabled')).toBe(true)
  })
})
