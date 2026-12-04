import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Autocomplete } from '../index'

const TAGS = ['SolidJS', 'TypeScript', 'Vitest', 'Floating UI']

describe('<Autocomplete.Root />', () => {
  it('filters suggestions on input and fills input on item press', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Autocomplete.Root items={TAGS} onValueChange={onValueChange}>
        <Autocomplete.Input placeholder="Search tags" />
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.Empty>No tags found</Autocomplete.Empty>
              <Autocomplete.List>
                {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    // openOnInputClick defaults to false for Autocomplete
    fireEvent.click(input)
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.input(input, { target: { value: 'so' } })
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(screen.getByRole('option', { name: 'SolidJS' })).toBeTruthy()
    expect(screen.queryByRole('option', { name: 'Vitest' })).toBeNull()

    fireEvent.click(screen.getByRole('option', { name: 'SolidJS' }))
    expect(input.value).toBe('SolidJS')
    expect(onValueChange).toHaveBeenLastCalledWith(
      'SolidJS',
      expect.objectContaining({ reason: 'item-press' }),
    )
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('supports inline completion mode="both" on keyboard highlight', () => {
    render(() => (
      <Autocomplete.Root items={TAGS} mode="both" defaultOpen>
        <Autocomplete.Input />
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.List>
                {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.getAttribute('aria-autocomplete')).toBe('both')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.value).toBe('SolidJS')

    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.value).toBe('TypeScript')
  })

  it('supports controlled value', () => {
    const [val, setVal] = createSignal('Vi')
    render(() => (
      <Autocomplete.Root items={TAGS} value={val()} onValueChange={setVal} defaultOpen>
        <Autocomplete.Input />
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.List>
                {(item: string) => <Autocomplete.Item value={item}>{item}</Autocomplete.Item>}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.value).toBe('Vi')
    expect(screen.getByRole('option', { name: 'Vitest' })).toBeTruthy()
    expect(screen.queryByRole('option', { name: 'SolidJS' })).toBeNull()

    fireEvent.click(screen.getByRole('option', { name: 'Vitest' }))
    expect(val()).toBe('Vitest')
  })
})
