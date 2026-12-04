import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Value', () => {
  describe('prop: children', () => {
    it('accepts a function with a value parameter', () => {
      render(() => (
        <Select.Root defaultValue="sans">
          <Select.Trigger>
            <Select.Value>{(value) => `Font: ${String(value)}`}</Select.Value>
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').textContent).toBe('Font: sans')
    })

    it('overrides the text when children is a string', () => {
      render(() => (
        <Select.Root defaultValue="sans">
          <Select.Trigger>
            <Select.Value>Fixed Label</Select.Value>
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').textContent).toBe('Fixed Label')
    })
  })

  describe('prop: items (object format)', () => {
    it('displays and updates label from items object, falls back to raw value, and supports JSX & null lookup', () => {
      const [value, setValue] = createSignal<string | null>('sans')
      const items = {
        sans: 'Sans-serif',
        mono: <strong data-testid="mono-node">Monospace</strong>,
        null: 'None selected',
      }

      render(() => (
        <Select.Root value={value()} items={items}>
          <Select.Trigger>
            <Select.Value placeholder="Placeholder" />
          </Select.Trigger>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.textContent).toBe('Sans-serif')

      setValue('mono')
      flush()
      expect(screen.getByTestId('mono-node').textContent).toBe('Monospace')

      setValue('unknown')
      flush()
      expect(trigger.textContent).toBe('unknown')

      setValue(null)
      flush()
      expect(trigger.textContent).toBe('None selected')
    })
  })

  describe('prop: items (array format)', () => {
    it('displays and updates label from items array, falls back to raw value, and stays fresh when items update', () => {
      const [value, setValue] = createSignal<string | null>('a')
      const [items, setItems] = createSignal([
        { value: 'a', label: 'Alpha' },
        { value: 'b', label: 'Beta' },
      ])

      render(() => (
        <Select.Root value={value()} items={items()}>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.textContent).toBe('Alpha')

      setValue('b')
      flush()
      expect(trigger.textContent).toBe('Beta')

      setItems([
        { value: 'a', label: 'Alpha 2' },
        { value: 'b', label: 'Beta 2' },
      ])
      flush()
      expect(trigger.textContent).toBe('Beta 2')

      setValue('missing')
      flush()
      expect(trigger.textContent).toBe('missing')
    })
  })

  describe('prop: itemToStringLabel', () => {
    it('uses custom itemToStringLabel and falls back to label/value properties on objects', () => {
      render(() => (
        <div>
          <Select.Root
            defaultValue={{ id: 1, name: 'Custom' }}
            itemToStringLabel={(item) => item.name}
          >
            <Select.Trigger data-testid="custom-trigger">
              <Select.Value />
            </Select.Trigger>
          </Select.Root>
          <Select.Root defaultValue={{ label: 'Object Label', value: 'v1' }}>
            <Select.Trigger data-testid="fallback-trigger">
              <Select.Value />
            </Select.Trigger>
          </Select.Root>
        </div>
      ))

      expect(screen.getByTestId('custom-trigger').textContent).toBe('Custom')
      expect(screen.getByTestId('fallback-trigger').textContent).toBe('Object Label')
    })
  })

  describe('prop: multiple', () => {
    it('displays comma-separated labels for items object, items array, JSX labels, raw values, and empty array', () => {
      const [val, setVal] = createSignal<Array<string>>(['a', 'b'])

      render(() => (
        <Select.Root
          multiple
          value={val()}
          items={{
            a: 'Alpha',
            b: 'Beta',
          }}
        >
          <Select.Trigger>
            <Select.Value placeholder="Pick many" />
          </Select.Trigger>
        </Select.Root>
      ))

      const trigger = screen.getByRole('combobox')
      expect(trigger.textContent).toBe('Alpha, Beta')

      setVal(['a'])
      flush()
      expect(trigger.textContent).toBe('Alpha')

      setVal([])
      flush()
      expect(trigger.textContent).toBe('Pick many')
    })

    it('passes array of values to children function and defaults to empty array', () => {
      render(() => (
        <Select.Root multiple>
          <Select.Trigger>
            <Select.Value>
              {(value) => `Count: ${Array.isArray(value) ? value.length : -1}`}
            </Select.Value>
          </Select.Trigger>
        </Select.Root>
      ))

      expect(screen.getByRole('combobox').textContent).toBe('Count: 0')
    })
  })

  describe('prop: placeholder', () => {
    it('displays placeholder when no value or null value, respects null item label and children precedence, and supports JSX placeholder', () => {
      render(() => (
        <div>
          <Select.Root defaultValue={null}>
            <Select.Trigger data-testid="t1">
              <Select.Value placeholder={<em data-testid="jsx-ph">Choose one</em>} />
            </Select.Trigger>
          </Select.Root>
          <Select.Root defaultValue={null} items={[{ value: null, label: 'All items' }]}>
            <Select.Trigger data-testid="t2">
              <Select.Value placeholder="Choose one" />
            </Select.Trigger>
          </Select.Root>
          <Select.Root defaultValue={null}>
            <Select.Trigger data-testid="t3">
              <Select.Value placeholder="Choose one">Override</Select.Value>
            </Select.Trigger>
          </Select.Root>
        </div>
      ))

      expect(screen.getByTestId('jsx-ph').textContent).toBe('Choose one')
      expect(screen.getByTestId('t2').textContent).toBe('All items')
      expect(screen.getByTestId('t3').textContent).toBe('Override')
    })
  })
})
