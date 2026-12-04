import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.ItemIndicator />', () => {
  it('renders only when its parent item is selected unless keepMounted is true', () => {
    const { queryByTestId } = render(() => (
      <Combobox.Root items={['A', 'B']} defaultValue="A" inline open>
        <Combobox.List>
          <Combobox.Item value="A">
            <Combobox.ItemIndicator data-testid="ind-a">✓</Combobox.ItemIndicator>A
          </Combobox.Item>
          <Combobox.Item value="B">
            <Combobox.ItemIndicator data-testid="ind-b">✓</Combobox.ItemIndicator>B
          </Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))

    expect(queryByTestId('ind-a')).toBeTruthy()
    expect(queryByTestId('ind-b')).toBeNull()
  })
})
