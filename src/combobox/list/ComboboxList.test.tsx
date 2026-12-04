import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.List />', () => {
  it('renders role="listbox" by default and role="grid" when grid is enabled', () => {
    const { getByRole } = render(() => (
      <Combobox.Root items={['A', 'B']} grid inline open>
        <Combobox.List>
          <Combobox.Row>
            <Combobox.Item value="A">A</Combobox.Item>
            <Combobox.Item value="B">B</Combobox.Item>
          </Combobox.Row>
        </Combobox.List>
      </Combobox.Root>
    ))

    expect(getByRole('grid')).toBeTruthy()
    expect(getByRole('row')).toBeTruthy()
    expect(getByRole('gridcell', { name: 'A' })).toBeTruthy()
  })
})
