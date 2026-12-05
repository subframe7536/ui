import { render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Collection />', () => {
  it('renders flat and grouped filtered collections', () => {
    const groups = [
      { value: 'Fruits', items: ['Apple', 'Apricot'] },
      { value: 'Vegetables', items: ['Carrot'] },
    ]
    render(() => (
      <Combobox.Root items={groups} inline open>
        <Combobox.List>
          {(group: { value: string; items: Array<string> }) => (
            <Combobox.Group items={group.items}>
              <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
              <Combobox.Collection>
                {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
              </Combobox.Collection>
            </Combobox.Group>
          )}
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByText('Fruits')).toBeTruthy()
    expect(screen.getByText('Vegetables')).toBeTruthy()
    expect(screen.getAllByRole('option')).toHaveLength(3)
  })

  it('renders nothing when a nested group does not provide items', () => {
    render(() => (
      <Combobox.Root defaultOpen>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                <Combobox.Group data-testid="group">
                  <Combobox.Collection>{(item: string) => <span>{item}</span>}</Combobox.Collection>
                </Combobox.Group>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    flush()

    expect(screen.getByTestId('group').innerHTML).toBe('')
  })
})
