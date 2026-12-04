import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

const FRUITS = ['Apple', 'Banana', 'Cherry', 'Date']

describe('<Combobox.Root />', () => {
  it('renders and opens popup on input click, selects an item, and updates input value', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root items={FRUITS} onValueChange={onValueChange}>
        <Combobox.Input placeholder="Pick a fruit" />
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
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.click(input)
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(input.getAttribute('aria-expanded')).toBe('true')

    const banana = screen.getByRole('option', { name: 'Banana' })
    fireEvent.click(banana)

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]?.[0]).toBe('Banana')
    expect(onValueChange.mock.calls[0]?.[1]?.reason).toBe('item-press')
    expect(input.value).toBe('Banana')
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('filters items as the user types', () => {
    render(() => (
      <Combobox.Root items={FRUITS}>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Empty>No results</Combobox.Empty>
              <Combobox.List>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const input = screen.getByRole('combobox') as HTMLInputElement
    fireEvent.input(input, { target: { value: 'ch' } })

    expect(screen.getByRole('option', { name: 'Cherry' })).toBeTruthy()
    expect(screen.queryByRole('option', { name: 'Apple' })).toBeNull()

    fireEvent.input(input, { target: { value: 'zzzz' } })
    expect(screen.queryByRole('option', { name: 'Cherry' })).toBeNull()
    expect(screen.getByRole('status').textContent).toBe('No results')
  })

  it('supports multiple selection mode', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Combobox.Root multiple items={FRUITS} defaultOpen onValueChange={onValueChange}>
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

    const listbox = screen.getByRole('listbox')
    expect(listbox.getAttribute('aria-multiselectable')).toBe('true')

    fireEvent.click(screen.getByRole('option', { name: 'Apple' }))
    expect(onValueChange).toHaveBeenLastCalledWith(
      ['Apple'],
      expect.objectContaining({ reason: 'item-press' }),
    )

    fireEvent.click(screen.getByRole('option', { name: 'Cherry' }))
    expect(onValueChange).toHaveBeenLastCalledWith(
      ['Apple', 'Cherry'],
      expect.objectContaining({ reason: 'item-press' }),
    )

    // Toggle off Apple
    fireEvent.click(screen.getByRole('option', { name: 'Apple' }))
    expect(onValueChange).toHaveBeenLastCalledWith(
      ['Cherry'],
      expect.objectContaining({ reason: 'item-press' }),
    )
  })

  it('supports controlled value and cancelable onValueChange', () => {
    const [val, setVal] = createSignal<string | null>('Apple')
    render(() => (
      <Combobox.Root
        items={FRUITS}
        defaultOpen
        value={val()}
        onValueChange={(next, details) => {
          if (next === 'Cherry') {
            details.cancel()
            return
          }
          setVal(next)
        }}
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
    expect(input.value).toBe('Apple')

    fireEvent.click(screen.getByRole('option', { name: 'Cherry' }))
    expect(val()).toBe('Apple')
    expect(input.value).toBe('Apple')

    fireEvent.click(screen.getByRole('option', { name: 'Banana' }))
    expect(val()).toBe('Banana')
    expect(input.value).toBe('Banana')
  })

  it('supports imperative actionsRef.close()', () => {
    const actionsRef: { current: Combobox.Root.Actions | null } = { current: null }
    render(() => (
      <Combobox.Root items={FRUITS} defaultOpen actionsRef={actionsRef}>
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

    expect(screen.queryByRole('listbox')).toBeTruthy()
    actionsRef.current?.close()
    flush()
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('supports form submission via hidden input and form reset', () => {
    const { container } = render(() => (
      <form>
        <Combobox.Root items={FRUITS} name="fruit" defaultValue="Apple" defaultOpen>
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
      </form>
    ))

    const hidden = container.querySelector('input[name="fruit"]') as HTMLInputElement
    expect(hidden).toBeTruthy()
    expect(hidden.value).toBe('Apple')

    fireEvent.click(screen.getByRole('option', { name: 'Date' }))
    expect(hidden.value).toBe('Date')

    const form = container.querySelector('form')!
    fireEvent(form, new Event('reset'))
    expect(hidden.value).toBe('Apple')
  })

  it('throws a clear error when items receives a non-collection object', () => {
    expect(() =>
      render(() => (
        <Combobox.Root items={{ invalid: true } as any}>
          <Combobox.Input />
        </Combobox.Root>
      )),
    ).toThrow(/not a collection/)
  })
})
