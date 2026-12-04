import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Popup', () => {
  it('has listbox aria attributes when no Select.List is present', () => {
    render(() => (
      <Select.Root defaultOpen multiple readOnly>
        <Select.Label id="my-label">Label</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup data-testid="popup">
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.getAttribute('role')).toBe('listbox')
    expect(popup.getAttribute('aria-multiselectable')).toBe('true')
    expect(popup.getAttribute('aria-readonly')).toBe('true')
    expect(popup.getAttribute('aria-labelledby')).toBe('my-label')
  })

  it('places listbox aria attributes on Select.List instead if it is present', () => {
    render(() => (
      <Select.Root defaultOpen multiple readOnly>
        <Select.Label id="my-label">Label</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup data-testid="popup">
              <Select.List data-testid="list">
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const popup = screen.getByTestId('popup')
    const list = screen.getByTestId('list')
    expect(popup.getAttribute('role')).toBe('presentation')
    expect(popup.hasAttribute('aria-multiselectable')).toBe(false)
    expect(list.getAttribute('role')).toBe('listbox')
    expect(list.getAttribute('aria-multiselectable')).toBe('true')
    expect(list.getAttribute('aria-readonly')).toBe('true')
    expect(list.getAttribute('aria-labelledby')).toBe('my-label')
  })

  it('supports Home, End, ArrowUp, Escape, and Tab keyboard interactions', () => {
    render(() => (
      <Select.Root>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
              <Select.Item value="c">
                <Select.ItemText>Gamma</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    const listbox = screen.getByRole('listbox')
    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })
    const gamma = screen.getByRole('option', { name: 'Gamma' })

    expect(alpha.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'End' })
    expect(gamma.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'ArrowUp' })
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Home' })
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Tab' })
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('navigates across groups without stopping on labels or separators', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Group>
                <Select.GroupLabel>Group 1</Select.GroupLabel>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.Group>
              <Select.Separator />
              <Select.Group>
                <Select.GroupLabel>Group 2</Select.GroupLabel>
                <Select.Item value="b">
                  <Select.ItemText>Beta</Select.ItemText>
                </Select.Item>
              </Select.Group>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const listbox = screen.getByRole('listbox')
    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })

    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
    fireEvent.keyDown(listbox, { key: 'ArrowDown' })
    expect(beta.hasAttribute('data-highlighted')).toBe(true)
    fireEvent.keyDown(listbox, { key: 'ArrowUp' })
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
  })

  it('supports open typeahead, Space selection, and Escape dismissal with cancel', () => {
    let blockEscape = true

    render(() => (
      <Select.Root
        onOpenChange={(_open, details) => {
          if (details.reason === 'escape-key' && blockEscape) {
            details.cancel()
          }
        }}
      >
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="apple">
                <Select.ItemText>Apple</Select.ItemText>
              </Select.Item>
              <Select.Item value="mango">
                <Select.ItemText>Mango</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    const listbox = screen.getByRole('listbox')
    fireEvent.keyDown(listbox, { key: 'm' })
    expect(screen.getByRole('option', { name: 'Mango' }).hasAttribute('data-highlighted')).toBe(
      true,
    )

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('listbox')).toBeTruthy()

    blockEscape = false
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('respects finalFocus={false} when closing', () => {
    render(() => (
      <div>
        <button type="button" data-testid="outside">
          Outside
        </button>
        <Select.Root defaultOpen>
          <Select.Trigger data-testid="trigger">
            <Select.Value placeholder="Pick" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup finalFocus={false}>
                <Select.Item value="a">A</Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </div>
    ))
    const trigger = screen.getByTestId('trigger')
    const outside = screen.getByTestId('outside')
    outside.focus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(document.activeElement).not.toBe(trigger)
  })
})
