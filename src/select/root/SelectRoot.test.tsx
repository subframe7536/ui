import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Select } from '../index'
import type { SelectRootActions } from '../index'

describe('select.Root', () => {
  it('opens listbox, navigates by keyboard, skips disabled items, and selects value', () => {
    const reasons: Array<string> = []

    render(() => (
      <Select.Root
        name="font"
        items={[
          { label: 'Sans-serif', value: 'sans' },
          { label: 'Serif', value: 'serif' },
          { label: 'Monospace', value: 'mono' },
        ]}
        onValueChange={(_value, details) => {
          reasons.push(details.reason)
        }}
      >
        <Select.Label>Font</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose font" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                <Select.Item value="sans">
                  <Select.ItemIndicator />
                  <Select.ItemText>Sans-serif</Select.ItemText>
                </Select.Item>
                <Select.Item value="serif" disabled>
                  <Select.ItemIndicator />
                  <Select.ItemText>Serif</Select.ItemText>
                </Select.Item>
                <Select.Item value="mono">
                  <Select.ItemIndicator />
                  <Select.ItemText>Monospace</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('data-placeholder')).toBe(true)
    expect(trigger.textContent).toContain('Choose font')

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    const listbox = screen.getByRole('listbox')
    const options = screen.getAllByRole('option')
    expect(options).toHaveLength(3)
    expect(options[0]!.hasAttribute('data-highlighted')).toBe(true)

    // ArrowDown skips disabled Serif and moves to Monospace.
    fireEvent.keyDown(listbox, { key: 'ArrowDown' })
    expect(options[2]!.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.keyDown(listbox, { key: 'Enter' })
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(trigger.textContent).toContain('Monospace')
    expect(reasons).toEqual([REASONS.itemPress])

    const hidden = document.querySelector('input[name="font"]') as HTMLInputElement | null
    expect(hidden?.value).toBe('mono')
  })

  describe('prop: multiple', () => {
    it('supports multiple selection without closing, toggles items, serializes form value, and updates required on hidden input', () => {
      render(() => (
        <Select.Root
          multiple
          required
          name="langs"
          defaultOpen
          defaultValue={['ts']}
          items={[
            { label: 'TypeScript', value: 'ts' },
            { label: 'Rust', value: 'rs' },
          ]}
        >
          <Select.Trigger>
            <Select.Value placeholder="Select languages" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Item value="ts">
                  <Select.ItemText>TypeScript</Select.ItemText>
                </Select.Item>
                <Select.Item value="rs">
                  <Select.ItemText>Rust</Select.ItemText>
                </Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      const hidden = document.querySelector('input[name="langs"]') as HTMLInputElement
      expect(hidden.value).toBe('ts')
      expect(hidden.required).toBe(false)

      fireEvent.click(screen.getByRole('option', { name: 'Rust' }))
      expect(screen.getByRole('listbox')).toBeTruthy()
      expect(screen.getByRole('combobox', { hidden: true }).textContent).toContain(
        'TypeScript, Rust',
      )
      expect(hidden.value).toBe('ts,rs')

      // Deselect both items -> hidden input becomes required and value becomes empty string.
      fireEvent.click(screen.getByRole('option', { name: 'TypeScript' }))
      fireEvent.click(screen.getByRole('option', { name: 'Rust' }))
      expect(hidden.value).toBe('')
      expect(hidden.required).toBe(true)
    })
  })

  describe('prop: readOnly', () => {
    it('opens the popup when clicked, marks listbox readonly, and does not commit values on click or Enter', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Select.Root readOnly defaultValue="a" onValueChange={onValueChange}>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  <Select.Item value="a">
                    <Select.ItemText>Alpha</Select.ItemText>
                  </Select.Item>
                  <Select.Item value="b">
                    <Select.ItemText>Beta</Select.ItemText>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.getAttribute('aria-readonly')).toBe('true')
      expect(trigger.hasAttribute('data-readonly')).toBe(true)

      fireEvent.click(trigger)
      const listbox = screen.getByRole('listbox')
      expect(listbox.getAttribute('aria-readonly')).toBe('true')

      fireEvent.click(screen.getByRole('option', { name: 'Beta' }))
      fireEvent.keyDown(listbox, { key: 'ArrowDown' })
      fireEvent.keyDown(listbox, { key: 'Enter' })
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe('prop: disabled & prop: id', () => {
    it('sets id on trigger and updates disabled state dynamically', () => {
      const [disabled, setDisabled] = createSignal(true)

      render(() => (
        <Select.Root id="my-select" disabled={disabled()}>
          <Select.Trigger>
            <Select.Value placeholder="Choose" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.id).toBe('my-select')
      expect(trigger.hasAttribute('disabled')).toBe(true)

      fireEvent.click(trigger)
      expect(screen.queryByRole('listbox')).toBeNull()

      setDisabled(false)
      flush()
      expect(trigger.hasAttribute('disabled')).toBe(false)
      fireEvent.click(trigger)
      expect(screen.getByRole('listbox')).toBeTruthy()
    })
  })

  describe('prop: onItemHighlighted', () => {
    it('reports highlighted value and index on highlight changes', () => {
      const onItemHighlighted = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Select.Root defaultOpen onItemHighlighted={onItemHighlighted}>
          <Select.Trigger>
            <Select.Value />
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
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))

      fireEvent.keyDown(screen.getByRole('listbox'), { key: 'ArrowDown' })
      expect(onItemHighlighted).toHaveBeenCalledWith('b', { index: 1 })
    })
  })

  it('respects eventDetails.cancel() on value change', () => {
    render(() => (
      <Select.Root
        defaultOpen
        defaultValue="a"
        onValueChange={(_value, details) => {
          details.cancel()
        }}
      >
        <Select.Trigger>
          <Select.Value />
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
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    fireEvent.click(screen.getByRole('option', { name: 'Beta' }))
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe('true')
  })

  it('supports controlled value, actionsRef.close()/unmount(), and label click focusing trigger', () => {
    const [val, setVal] = createSignal<string | null>('a')
    let actions: SelectRootActions | undefined

    render(() => (
      <Select.Root
        value={val()}
        onValueChange={(next) => setVal(next)}
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
      >
        <Select.Label>Framework</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>SolidJS</Select.ItemText>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>React</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    expect(screen.getByRole('listbox')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.click(screen.getByRole('combobox'))
    expect(screen.getByRole('listbox')).toBeTruthy()
    actions?.unmount()
    flush()
    expect(screen.queryByRole('listbox')).toBeNull()

    fireEvent.click(screen.getByText('Framework'))
    expect(document.activeElement).toBe(screen.getByRole('combobox'))
  })

  it('supports object values with isItemEqualToValue, itemToStringLabel, and itemToStringValue', () => {
    interface User {
      id: number
      name: string
    }

    const users: Array<User> = [
      { id: 1, name: 'Ada' },
      { id: 2, name: 'Linus' },
    ]

    render(() => (
      <Select.Root<User>
        name="user"
        defaultOpen
        defaultValue={{ id: 1, name: 'Ada' }}
        isItemEqualToValue={(item, selected) => item.id === selected.id}
        itemToStringLabel={(item) => item.name}
        itemToStringValue={(item) => String(item.id)}
      >
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value={users[0]!}>
                <Select.ItemText>Ada</Select.ItemText>
              </Select.Item>
              <Select.Item value={users[1]!}>
                <Select.ItemText>Linus</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    expect(screen.getByRole('combobox', { hidden: true }).textContent).toBe('Ada')
    expect(screen.getByRole('option', { name: 'Ada' }).getAttribute('aria-selected')).toBe('true')

    fireEvent.click(screen.getByRole('option', { name: 'Linus' }))
    expect(screen.getByRole('combobox').textContent).toBe('Linus')
    const hidden = document.querySelector('input[name="user"]') as HTMLInputElement | null
    expect(hidden?.value).toBe('2')
  })

  it('forwards autoComplete, form, and inputRef to the hidden input', () => {
    let hiddenEl: HTMLInputElement | undefined
    render(() => (
      <Select.Root
        name="country"
        defaultValue="us"
        autoComplete="country"
        form="checkout-form"
        inputRef={(el) => {
          hiddenEl = el
        }}
      >
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
      </Select.Root>
    ))
    expect(hiddenEl).toBeInstanceOf(HTMLInputElement)
    expect(hiddenEl?.getAttribute('autocomplete')).toBe('country')
    expect(hiddenEl?.getAttribute('form')).toBe('checkout-form')
    expect(hiddenEl?.value).toBe('us')
  })
})
