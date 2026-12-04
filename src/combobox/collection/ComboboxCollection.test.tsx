import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Collection />', () => {
  it('renders flat and grouped filtered collections', () => {
    const groups = [
      { value: 'Fruits', items: ['Apple', 'Apricot'] },
      { value: 'Vegetables', items: ['Carrot'] },
    ]
    const { getAllByRole, getByText } = render(() => (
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

    expect(getByText('Fruits')).toBeTruthy()
    expect(getByText('Vegetables')).toBeTruthy()
    expect(getAllByRole('option')).toHaveLength(3)
  })
})
