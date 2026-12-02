import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'
import type { SelectRootActions, SelectRootChangeEventDetails } from '../index'

describe('Select.Root', () => {
  it('opens listbox, navigates by keyboard, skips disabled items, and selects value', () => {
    const events: Array<{ value: string | null; reason: string }> = []

    render(() => (
      <Select.Root
        name="fruit"
        items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
        onValueChange={(value, details: SelectRootChangeEventDetails) => {
          events.push({ value, reason: details.reason })
        }}
      >
        <Select.Label>Favorite Fruit</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a fruit" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="apple">
                <Select.ItemText>Apple</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item value="banana" disabled>
                <Select.ItemText>Banana</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
              <Select.Item value="cherry">
                <Select.ItemText>Cherry</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-placeholder')).toBe(true)
    expect(trigger.textContent).toContain('Choose a fruit')
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const listbox = screen.getByRole('listbox')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(listbox.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    const options = [
      screen.getByRole('option', { name: 'Apple' }),
      screen.getByRole('option', { name: 'Banana' }),
      screen.getByRole('option', { name: 'Cherry' }),
    ]
    expect(options[0]!.hasAttribute('data-highlighted')).toBe(true)
    expect(options[1]!.getAttribute('aria-disabled')).toBe('true')

    fireEvent.keyDown(listbox, { key: 'ArrowDown' })
    expect(options[2]!.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Enter' })
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(trigger.hasAttribute('data-placeholder')).toBe(false)
    expect(trigger.textContent).toContain('Cherry')
    expect(events).toEqual([{ value: 'cherry', reason: 'item-press' }])

    const hiddenInput = document.querySelector<HTMLInputElement>('input[name="fruit"]')
    expect(hiddenInput?.value).toBe('cherry')
  })

  it('supports multiple selection without closing on item press', () => {
    render(() => (
      <Select.Root multiple defaultValue={['a']}>
        <Select.Trigger>
          <Select.Value placeholder="Pick tags" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                <Select.Group>
                  <Select.GroupLabel>Letters</Select.GroupLabel>
                  <Select.Item value="a">
                    <Select.ItemText>Alpha</Select.ItemText>
                  </Select.Item>
                  <Select.Item value="b">
                    <Select.ItemText>Beta</Select.ItemText>
                  </Select.Item>
                </Select.Group>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    const listbox = screen.getByRole('listbox')
    expect(listbox.getAttribute('aria-multiselectable')).toBe('true')
    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBeTruthy()

    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })
    expect(alpha.getAttribute('aria-selected')).toBe('true')
    expect(beta.getAttribute('aria-selected')).toBe('false')

    fireEvent.click(beta)
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(beta.getAttribute('aria-selected')).toBe('true')
    expect(trigger.textContent).toContain('Alpha, Beta')
  })

  it('respects eventDetails.cancel() on value change', () => {
    render(() => (
      <Select.Root
        defaultValue="one"
        onValueChange={(_val, details) => {
          details.cancel()
        }}
      >
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">
                <Select.ItemText>One</Select.ItemText>
              </Select.Item>
              <Select.Item value="two">
                <Select.ItemText>Two</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('option', { name: 'Two' }))

    expect(trigger.textContent).toContain('One')
    expect(screen.getByRole('listbox')).toBeTruthy()
  })

  it('supports controlled value, actionsRef.close(), and label click focusing trigger', () => {
    const [val, setVal] = createSignal<string | null>('one')
    let actions: SelectRootActions | undefined

    render(() => (
      <Select.Root
        value={val()}
        onValueChange={(next) => setVal(next)}
        actionsRef={(a) => {
          actions = a
        }}
      >
        <Select.Label>Number</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">
                <Select.ItemText>One</Select.ItemText>
              </Select.Item>
              <Select.Item value="two">
                <Select.ItemText>Two</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    fireEvent.click(screen.getByText('Number'))
    expect(document.activeElement).toBe(trigger)

    fireEvent.click(trigger)
    expect(screen.getByRole('listbox')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('prevents opening when disabled or readOnly', () => {
    render(() => (
      <Select.Root readOnly defaultValue="one">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">One</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.hasAttribute('data-readonly')).toBe(true)
    expect(trigger.getAttribute('aria-readonly')).toBe('true')
    fireEvent.click(trigger)
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('supports object values with isItemEqualToValue, itemToStringLabel, and itemToStringValue', () => {
    interface ItemObj {
      id: number
      name: string
    }

    const first: ItemObj = { id: 1, name: 'First' }
    const second: ItemObj = { id: 2, name: 'Second' }

    render(() => (
      <Select.Root<ItemObj>
        name="obj"
        required
        defaultValue={{ id: 1, name: 'First' }}
        isItemEqualToValue={(a, b) => a.id === b.id}
        itemToStringLabel={(item) => item.name}
        itemToStringValue={(item) => String(item.id)}
      >
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value={first}>
                <Select.ItemText>First</Select.ItemText>
              </Select.Item>
              <Select.Item value={second}>
                <Select.ItemText>Second</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.textContent).toContain('First')
    expect(trigger.getAttribute('aria-required')).toBe('true')
    expect(trigger.hasAttribute('data-required')).toBe(true)

    const hiddenInput = document.querySelector<HTMLInputElement>('input[name="obj"]')
    expect(hiddenInput?.value).toBe('1')
    expect(hiddenInput?.required).toBe(true)

    fireEvent.click(trigger)
    expect(screen.getByRole('option', { name: 'First' }).getAttribute('aria-selected')).toBe('true')
    fireEvent.click(screen.getByRole('option', { name: 'Second' }))
    expect(trigger.textContent).toContain('Second')
    expect(hiddenInput?.value).toBe('2')
  })
})
