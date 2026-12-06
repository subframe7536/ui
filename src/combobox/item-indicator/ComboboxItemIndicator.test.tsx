import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.ItemIndicator />', () => {
  it('hides the indicator when the item comparator returns undefined', () => {
    render(() => (
      <Combobox.Root
        value="apple"
        // @ts-expect-error JavaScript comparators can return undefined for a non-match.
        isItemEqualToValue={(item, value) => (item === value ? true : undefined)}
      >
        <Combobox.List>
          <Combobox.Item value="apple">
            Apple
            <Combobox.ItemIndicator data-testid="selected" />
          </Combobox.Item>
          <Combobox.Item value="banana">
            Banana
            <Combobox.ItemIndicator data-testid="unselected" />
          </Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('selected').hasAttribute('data-selected')).toBe(true)
    expect(screen.getByRole('option', { name: 'Banana' }).getAttribute('aria-selected')).toBe(
      'false',
    )
    expect(screen.queryByTestId('unselected')).toBeNull()
  })

  it('updates a mounted indicator when its item becomes unselected', () => {
    render(() => (
      <Combobox.Root defaultOpen defaultValue="apple">
        <Combobox.Input />
        <Combobox.Portal keepMounted>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="apple">
                  apple
                  <Combobox.ItemIndicator keepMounted data-testid="apple-indicator" />
                </Combobox.Item>
                <Combobox.Item value="banana">banana</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('apple-indicator').hasAttribute('data-selected')).toBe(true)

    fireEvent.click(screen.getByRole('option', { name: 'banana' }))
    flush()

    expect(screen.getByTestId('apple-indicator').hasAttribute('data-selected')).toBe(false)
  })

  it('mounts only while selected when keepMounted is false', () => {
    const [value, setValue] = createSignal<string | null>('b')

    render(() => (
      <Combobox.Root value={value()} open>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="a">
                  a
                  <Combobox.ItemIndicator data-testid="indicator" />
                </Combobox.Item>
                <Combobox.Item value="b">b</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    expect(screen.queryByTestId('indicator')).toBeNull()

    setValue('a')
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute('data-selected')).toBe(true)
    expect(indicator.getAttribute('aria-hidden')).toBe('true')
    expect(indicator.hasAttribute('selected')).toBe(false)

    setValue('b')
    flush()

    expect(screen.queryByTestId('indicator')).toBeNull()

    setValue('a')
    flush()

    expect(screen.getByTestId('indicator').hasAttribute('data-selected')).toBe(true)
  })

  it('preserves the kept-mounted element across selection changes', () => {
    const [value, setValue] = createSignal<string | null>('b')

    render(() => (
      <Combobox.Root value={value()} open>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Item value="a">
                  a
                  <Combobox.ItemIndicator keepMounted data-testid="indicator" />
                </Combobox.Item>
                <Combobox.Item value="b">b</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute('data-selected')).toBe(false)

    setValue('a')
    flush()

    expect(screen.getByTestId('indicator')).toBe(indicator)
    expect(indicator.hasAttribute('data-selected')).toBe(true)

    setValue('b')
    flush()

    expect(screen.getByTestId('indicator')).toBe(indicator)
    expect(indicator.hasAttribute('data-selected')).toBe(false)

    setValue('a')
    flush()

    expect(screen.getByTestId('indicator')).toBe(indicator)
    expect(indicator.hasAttribute('data-selected')).toBe(true)
  })
})
