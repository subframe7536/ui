import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Select } from '../index'

const COUNTRIES = [
  { label: 'Australia', value: 'au' },
  { label: 'Brazil', value: 'br' },
  { label: 'Canada', value: 'ca' },
  { label: 'France', value: 'fr' },
] as const

describe('<Select.FilterProvider /> (SelectFilterRoot)', () => {
  describe('prop: autoHighlight', () => {
    it('highlights the first matching option when typing if autoHighlight is true', () => {
      render(() => (
        <Select.FilterProvider autoHighlight>
          <Select.Root defaultOpen items={COUNTRIES}>
            <Select.Trigger>
              <Select.Value placeholder="Country" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.Input aria-label="Filter countries" />
                  <Select.List>
                    <For each={COUNTRIES}>
                      {(item) => (
                        <Select.Item value={item.value}>
                          <Select.ItemText>{item.label}</Select.ItemText>
                        </Select.Item>
                      )}
                    </For>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Select.FilterProvider>
      ))
      flush()

      const input = screen.getByRole('searchbox', { name: 'Filter countries' }) as HTMLInputElement
      expect(input.getAttribute('aria-activedescendant')).toBeNull()

      fireEvent.input(input, { target: { value: 'fr' } })
      flush()

      const france = screen.getByRole('option', { name: 'France' })
      expect(france.hasAttribute('data-highlighted')).toBe(true)
      expect(input.getAttribute('aria-activedescendant')).toBe(france.id)
    })

    it('highlights the first enabled option on open when autoHighlight is "always"', () => {
      render(() => (
        <Select.FilterProvider autoHighlight="always">
          <Select.Root defaultOpen items={COUNTRIES}>
            <Select.Trigger>
              <Select.Value placeholder="Country" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.Input aria-label="Filter countries" />
                  <Select.List>
                    <Select.Item value="au" disabled>
                      <Select.ItemText>Australia</Select.ItemText>
                    </Select.Item>
                    <Select.Item value="br">
                      <Select.ItemText>Brazil</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Select.FilterProvider>
      ))
      flush()

      const brazil = screen.getByRole('option', { name: 'Brazil' })
      expect(brazil.hasAttribute('data-highlighted')).toBe(true)
    })
  })

  describe('prop: readOnly', () => {
    it('prevents selecting a different option when readOnly is true', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Select.FilterProvider>
          <Select.Root defaultOpen defaultValue="au" readOnly onValueChange={onValueChange}>
            <Select.Trigger>
              <Select.Value placeholder="Country" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.Input aria-label="Filter countries" />
                  <Select.List>
                    <For each={COUNTRIES}>
                      {(item) => (
                        <Select.Item value={item.value}>
                          <Select.ItemText>{item.label}</Select.ItemText>
                        </Select.Item>
                      )}
                    </For>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </Select.FilterProvider>
      ))
      flush()

      fireEvent.click(screen.getByRole('option', { name: 'France' }))
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  it('supports controlled filter value and resets query when popup closes', () => {
    function ControlledFilterSelect() {
      const [query, setQuery] = createSignal('')
      const [open, setOpen] = createSignal(true)

      return (
        <>
          <button type="button" data-testid="close-btn" onClick={() => setOpen(false)}>
            Close
          </button>
          <Select.FilterProvider value={query()} onValueChange={(next) => setQuery(next)}>
            <Select.Root open={open()} onOpenChange={(next) => setOpen(next)} items={COUNTRIES}>
              <Select.Trigger>
                <Select.Value placeholder="Country" />
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner>
                  <Select.Popup>
                    <Select.Input aria-label="Filter countries" />
                    <Select.List>
                      <For each={COUNTRIES}>
                        {(item) => (
                          <Select.Item value={item.value}>
                            <Select.ItemText>{item.label}</Select.ItemText>
                          </Select.Item>
                        )}
                      </For>
                    </Select.List>
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </Select.FilterProvider>
          <span data-testid="query-out">{query()}</span>
        </>
      )
    }

    render(() => <ControlledFilterSelect />)
    flush()

    const input = screen.getByRole('searchbox', { name: 'Filter countries' }) as HTMLInputElement
    fireEvent.input(input, { target: { value: 'can' } })
    flush()

    expect(screen.getByTestId('query-out').textContent).toBe('can')
    expect(screen.getAllByRole('option')).toHaveLength(1)
    expect(screen.getByRole('option', { name: 'Canada' })).toBeTruthy()

    fireEvent.click(screen.getByTestId('close-btn'))
    flush()
    expect(screen.getByTestId('query-out').textContent).toBe('')
  })

  it('supports manual filtering when filter={null}', () => {
    render(() => (
      <Select.FilterProvider filter={null}>
        <Select.Root defaultOpen items={COUNTRIES}>
          <Select.Trigger>
            <Select.Value placeholder="Country" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Input aria-label="Filter countries" />
                <Select.List>
                  <For each={COUNTRIES}>
                    {(item) => (
                      <Select.Item value={item.value}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                      </Select.Item>
                    )}
                  </For>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </Select.FilterProvider>
    ))
    flush()

    const input = screen.getByRole('searchbox', { name: 'Filter countries' }) as HTMLInputElement
    fireEvent.input(input, { target: { value: 'zzz' } })
    flush()

    expect(screen.getAllByRole('option')).toHaveLength(4)
  })
})
