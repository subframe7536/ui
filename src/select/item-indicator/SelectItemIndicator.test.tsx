import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.ItemIndicator', () => {
  it('mounts only while selected when keepMounted is false', () => {
    const [value, setValue] = createSignal<string | null>('a')

    render(() => (
      <Select.Root defaultOpen value={value()} onValueChange={(next) => setValue(next)}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
                <Select.ItemIndicator data-testid="ind-a">Selected</Select.ItemIndicator>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
                <Select.ItemIndicator data-testid="ind-b">Selected</Select.ItemIndicator>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    expect(screen.getByTestId('ind-a').textContent).toBe('Selected')
    expect(screen.queryByTestId('ind-b')).toBeNull()

    setValue('b')
    flush()
    expect(screen.queryByTestId('ind-a')).toBeNull()
    expect(screen.getByTestId('ind-b').textContent).toBe('Selected')
  })

  it('preserves the kept-mounted element across selection changes', () => {
    render(() => (
      <Select.Root defaultOpen defaultValue={['a']} multiple>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
                <Select.ItemIndicator keepMounted data-testid="ind-a" />
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
                <Select.ItemIndicator keepMounted data-testid="ind-b" />
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const indA = screen.getByTestId('ind-a')
    const indB = screen.getByTestId('ind-b')
    expect(indA.hasAttribute('data-selected')).toBe(true)
    expect(indB.hasAttribute('data-selected')).toBe(false)

    fireEvent.click(screen.getByRole('option', { name: 'Alpha' }))
    expect(screen.getByTestId('ind-a')).toBe(indA)
    expect(indA.hasAttribute('data-selected')).toBe(false)

    fireEvent.click(screen.getByRole('option', { name: 'Beta' }))
    expect(screen.getByTestId('ind-b')).toBe(indB)
    expect(indB.hasAttribute('data-selected')).toBe(true)
  })
})
