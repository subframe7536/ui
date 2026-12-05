import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Value />', () => {
  describe('prop: children', () => {
    it('renders current selected value via function child', () => {
      render(() => (
        <Combobox.Root items={['Apple', 'Banana']} defaultValue="Apple">
          <div data-testid="value">
            <Combobox.Value>{(v: string | null) => `Selected: ${v}`}</Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Selected: Apple')
    })

    it('renders function child with null when no value is selected', () => {
      render(() => (
        <Combobox.Root items={['Apple', 'Banana']}>
          <div data-testid="value">
            <Combobox.Value>{(v: string | null) => v ?? 'Empty'}</Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Empty')
    })

    it('renders function child with complex objects', () => {
      const obj = { id: 1, title: 'SolidJS' }
      render(() => (
        <Combobox.Root items={[obj]} defaultValue={obj}>
          <div data-testid="value">
            <Combobox.Value>
              {(v: typeof obj | null) => (v ? `${v.id}:${v.title}` : 'None')}
            </Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('1:SolidJS')
    })

    it('overrides value display when children is a static string', () => {
      render(() => (
        <Combobox.Root items={['Apple']} defaultValue="Apple">
          <div data-testid="value">
            <Combobox.Value>Static Label</Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Static Label')
    })

    it('renders complex JSX element children', () => {
      render(() => (
        <Combobox.Root items={['Apple']} defaultValue="Apple">
          <div data-testid="value">
            <Combobox.Value>
              <strong data-testid="strong">Custom</strong>
            </Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('strong').textContent).toBe('Custom')
    })
  })

  describe('selected value with label property', () => {
    it('renders label from selected value object', () => {
      render(() => (
        <Combobox.Root defaultValue={{ value: 'a', label: 'Alpha' }}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Alpha')
    })

    it('renders JSX label from selected value object', () => {
      render(() => (
        <Combobox.Root defaultValue={{ value: 'a', label: <em>Alpha Node</em> }}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Alpha Node')
    })

    it('handles selected value with null label gracefully', () => {
      render(() => (
        <Combobox.Root defaultValue={{ value: 'a', label: null }}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('')
    })
  })

  describe('items array format', () => {
    it('renders null item label from items array when no value is selected', () => {
      const items = [
        { value: null, label: 'All items' },
        { value: 'a', label: 'Alpha' },
      ]
      render(() => (
        <Combobox.Root items={items}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('All items')
    })

    it('renders null item label when input is inside popup and no defaultValue', () => {
      const items = [
        { value: null, label: 'None selected' },
        { value: 'a', label: 'Alpha' },
      ]
      render(() => (
        <Combobox.Root items={items}>
          <Combobox.Trigger data-testid="trigger">
            <Combobox.Value />
          </Combobox.Trigger>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Input />
                <Combobox.List>
                  {(item: (typeof items)[number]) => (
                    <Combobox.Item value={item.value}>{item.label}</Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('trigger').textContent).toBe('None selected')
    })

    it('displays label from items array when value is selected', () => {
      const items = [
        { value: 'a', label: 'Alpha' },
        { value: 'b', label: 'Beta' },
      ]
      render(() => (
        <Combobox.Root items={items} defaultValue="b">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Beta')
    })

    it('updates label reactively when controlled value changes', () => {
      const items = [
        { value: 'a', label: 'Alpha' },
        { value: 'b', label: 'Beta' },
      ]
      const [val, setVal] = createSignal<string | null>('a')
      render(() => (
        <Combobox.Root items={items} value={val()}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Alpha')

      setVal('b')
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Beta')
    })

    it('supports JSX element labels in items array', () => {
      const items = [{ value: 'a', label: <span data-testid="lbl">Alpha JSX</span> }]
      render(() => (
        <Combobox.Root items={items} defaultValue="a">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('lbl').textContent).toBe('Alpha JSX')
    })

    it('uses first match for duplicate values in items array', () => {
      const items = [
        { value: 'dup', label: 'First Match' },
        { value: 'dup', label: 'Second Match' },
      ]
      render(() => (
        <Combobox.Root items={items} defaultValue="dup">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('First Match')
    })

    it('is not stale after items prop is updated reactively', () => {
      const [items, setItems] = createSignal([{ value: 'a', label: 'Old Alpha' }])
      render(() => (
        <Combobox.Root items={items()} defaultValue="a">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Old Alpha')

      setItems([{ value: 'a', label: 'New Alpha' }])
      flush()
      expect(screen.getByTestId('value').textContent).toBe('New Alpha')
    })
  })

  describe('grouped items', () => {
    it('resolves label from grouped items structure', () => {
      const groups = [
        {
          value: 'Fruits',
          items: [
            { value: 'apple', label: 'Red Apple' },
            { value: 'banana', label: 'Yellow Banana' },
          ],
        },
      ]
      render(() => (
        <Combobox.Root items={groups} defaultValue="banana">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Yellow Banana')
    })

    it('resolves null item label inside grouped items structure', () => {
      const groups = [
        {
          value: 'Default',
          items: [{ value: null, label: 'Any Fruit' }],
        },
        {
          value: 'Fruits',
          items: [{ value: 'apple', label: 'Apple' }],
        },
      ]
      render(() => (
        <Combobox.Root items={groups}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Any Fruit')
    })
  })

  describe('multiple selection', () => {
    it('displays comma-separated labels from items array', () => {
      const items = [
        { value: 'a', label: 'Alpha' },
        { value: 'b', label: 'Beta' },
        { value: 'c', label: 'Gamma' },
      ]
      render(() => (
        <Combobox.Root multiple items={items} defaultValue={['a', 'c']}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Alpha, Gamma')
    })

    it('supports JSX element labels for multiple selections', () => {
      const items = [
        { value: 'a', label: <span>Alpha</span> },
        { value: 'b', label: <span>Beta</span> },
      ]
      render(() => (
        <Combobox.Root multiple items={items} defaultValue={['a', 'b']}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Alpha, Beta')
    })

    it('falls back to raw values when items are not provided', () => {
      render(() => (
        <Combobox.Root multiple defaultValue={['x', 'y']}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('x, y')
    })
  })

  describe('primitive values', () => {
    it('handles string values correctly', () => {
      render(() => (
        <Combobox.Root defaultValue="Hello">
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Hello')
    })

    it('handles number values correctly including 0', () => {
      render(() => (
        <Combobox.Root defaultValue={0}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('0')
    })

    it('handles boolean values correctly', () => {
      render(() => (
        <Combobox.Root defaultValue={false}>
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('false')
    })
  })

  describe('prop: itemToStringLabel', () => {
    it('uses custom itemToStringLabel function for single object value', () => {
      const items = [{ code: 'US', name: 'United States' }]
      render(() => (
        <Combobox.Root
          items={items}
          defaultValue={items[0]}
          itemToStringLabel={(item) => `${item.name} (${item.code})`}
        >
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('United States (US)')
    })

    it('uses custom itemToStringLabel function for multiple object values', () => {
      const items = [
        { code: 'US', name: 'United States' },
        { code: 'JP', name: 'Japan' },
      ]
      render(() => (
        <Combobox.Root
          multiple
          items={items}
          defaultValue={items}
          itemToStringLabel={(item) => item.name}
        >
          <div data-testid="value">
            <Combobox.Value />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('United States, Japan')
    })
  })

  describe('prop: placeholder', () => {
    it('displays placeholder when no value is selected', () => {
      render(() => (
        <Combobox.Root items={['Apple', 'Banana']}>
          <div data-testid="value">
            <Combobox.Value placeholder="Choose a fruit" />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Choose a fruit')
    })

    it('does not display placeholder when value is selected', () => {
      render(() => (
        <Combobox.Root items={['Apple', 'Banana']} defaultValue="Apple">
          <div data-testid="value">
            <Combobox.Value placeholder="Choose a fruit" />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Apple')
    })

    it('children prop takes precedence over placeholder', () => {
      render(() => (
        <Combobox.Root items={['Apple']}>
          <div data-testid="value">
            <Combobox.Value placeholder="Placeholder">Static Child</Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Static Child')
    })

    it('children function takes precedence over placeholder', () => {
      render(() => (
        <Combobox.Root items={['Apple']}>
          <div data-testid="value">
            <Combobox.Value placeholder="Placeholder">
              {(v: string | null) => v ?? 'Fn Fallback'}
            </Combobox.Value>
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Fn Fallback')
    })

    it('null item label in items takes precedence over placeholder', () => {
      const items = [
        { value: null, label: 'All' },
        { value: 'a', label: 'Alpha' },
      ]
      render(() => (
        <Combobox.Root items={items}>
          <div data-testid="value">
            <Combobox.Value placeholder="Choose..." />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('All')
    })

    it('uses placeholder when items have null value without label', () => {
      const items = [
        { value: null, label: '' },
        { value: 'a', label: 'Alpha' },
      ]
      render(() => (
        <Combobox.Root items={items}>
          <div data-testid="value">
            <Combobox.Value placeholder="Choose..." />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Choose...')
    })

    it('supports JSX element as placeholder', () => {
      render(() => (
        <Combobox.Root items={['Apple']}>
          <div data-testid="value">
            <Combobox.Value placeholder={<span data-testid="ph">Select item</span>} />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('ph').textContent).toBe('Select item')
    })

    it('displays placeholder when multiple mode has empty array', () => {
      render(() => (
        <Combobox.Root multiple items={['Apple']} defaultValue={[]}>
          <div data-testid="value">
            <Combobox.Value placeholder="None selected" />
          </div>
        </Combobox.Root>
      ))
      flush()
      expect(screen.getByTestId('value').textContent).toBe('None selected')
    })
  })
})
