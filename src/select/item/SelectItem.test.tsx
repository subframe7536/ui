import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('Select.Item', () => {
  it('supports pointer hover highlight and ItemIndicator keepMounted', () => {
    render(() => (
      <Select.Root defaultValue="a">
        <Select.Trigger>
          <Select.Value>{(value) => `Selected: ${String(value)}`}</Select.Value>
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

    const trigger = screen.getByRole('combobox')
    expect(trigger.textContent).toContain('Selected: a')

    fireEvent.click(trigger)
    expect(screen.getByTestId('ind-a').hasAttribute('data-selected')).toBe(true)
    expect(screen.getByTestId('ind-b').hasAttribute('data-selected')).toBe(false)

    const beta = screen.getByRole('option', { name: 'Beta' })
    fireEvent.pointerMove(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.pointerLeave(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(false)
  })

  it('respects highlightItemOnHover={false}, disabled, and preventBaseUIHandler()', () => {
    render(() => (
      <Select.Root defaultOpen highlightItemOnHover={false} defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b" disabled>
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
              <Select.Item
                value="c"
                onClick={(event) => {
                  event.preventBaseUIHandler()
                }}
              >
                <Select.ItemText>Gamma</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const beta = screen.getByRole('option', { name: 'Beta' })
    const gamma = screen.getByRole('option', { name: 'Gamma' })

    fireEvent.pointerMove(gamma)
    expect(gamma.hasAttribute('data-highlighted')).toBe(false)

    fireEvent.click(beta)
    expect(screen.getByRole('listbox')).toBeTruthy()

    fireEvent.click(gamma)
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe('true')
  })
})
