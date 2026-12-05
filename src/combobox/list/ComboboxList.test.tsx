import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Autocomplete } from '../../autocomplete'
import { Combobox } from '../index'

describe('<Combobox.List />', () => {
  it('sets role="listbox" by default and role="grid" when grid is true', () => {
    const { unmount } = render(() => (
      <Combobox.Root items={['A']} inline open>
        <Combobox.List>
          <Combobox.Item value="A">A</Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()
    expect(screen.getByRole('listbox')).toBeTruthy()
    unmount()

    render(() => (
      <Combobox.Root items={['A']} grid inline open>
        <Combobox.List>
          <Combobox.Row>
            <Combobox.Item value="A">A</Combobox.Item>
          </Combobox.Row>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()
    expect(screen.getByRole('grid')).toBeTruthy()
  })

  it('sets role="listbox" and aria-multiselectable in multiple mode', () => {
    render(() => (
      <Combobox.Root multiple items={['A', 'B']} inline open>
        <Combobox.List>
          <Combobox.Item value="A">A</Combobox.Item>
          <Combobox.Item value="B">B</Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    const listbox = screen.getByRole('listbox')
    expect(listbox.getAttribute('aria-multiselectable')).toBe('true')
  })

  it('sets aria-readonly on the listbox when the root is readOnly', () => {
    render(() => (
      <Combobox.Root items={['A']} readOnly inline open>
        <Combobox.List>
          <Combobox.Item value="A">A</Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByRole('listbox').getAttribute('aria-readonly')).toBe('true')
  })

  it('does not set aria-readonly on the grid when the root is readOnly', () => {
    render(() => (
      <Combobox.Root items={['A']} grid readOnly inline open>
        <Combobox.List>
          <Combobox.Row>
            <Combobox.Item value="A">A</Combobox.Item>
          </Combobox.Row>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByRole('grid').hasAttribute('aria-readonly')).toBe(false)
  })

  it('does not set aria-readonly on the listbox by default', () => {
    render(() => (
      <Combobox.Root items={['A']} inline open>
        <Combobox.List>
          <Combobox.Item value="A">A</Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByRole('listbox').hasAttribute('aria-readonly')).toBe(false)
  })

  it('sets aria-readonly on the Autocomplete listbox when the root is readOnly', () => {
    render(() => (
      <Autocomplete.Root items={['A']} readOnly inline open>
        <Autocomplete.List>
          <Autocomplete.Item value="A">A</Autocomplete.Item>
        </Autocomplete.List>
      </Autocomplete.Root>
    ))
    flush()

    expect(screen.getByRole('listbox').getAttribute('aria-readonly')).toBe('true')
  })

  it('does not prevent Enter when no item is highlighted', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root items={['Apple', 'Banana']} defaultOpen onValueChange={onValueChange}>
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
    flush()

    const listbox = screen.getByRole('listbox')
    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })
    listbox.dispatchEvent(event)
    flush()

    expect(event.defaultPrevented).toBe(false)
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('selects the highlighted item with Enter on the list', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root items={['Apple', 'Banana']} defaultOpen onValueChange={onValueChange}>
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
    flush()

    const input = screen.getByRole('combobox')
    const listbox = screen.getByRole('listbox')
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    flush()

    fireEvent.keyDown(listbox, { key: 'Enter' })
    flush()

    expect(onValueChange).toHaveBeenCalledWith(
      'Apple',
      expect.objectContaining({ reason: 'item-press' }),
    )
  })
})
