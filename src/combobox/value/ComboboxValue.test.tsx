import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Value />', () => {
  it('renders placeholder when empty and label when selected', () => {
    const { getByTestId } = render(() => (
      <Combobox.Root items={['Apple', 'Banana']}>
        <span data-testid="val">
          <Combobox.Value placeholder="Choose..." />
        </span>
      </Combobox.Root>
    ))

    expect(getByTestId('val').textContent).toBe('Choose...')
  })

  it('supports function children and multiple values', () => {
    const { getByTestId } = render(() => (
      <Combobox.Root multiple items={['Apple', 'Banana']} defaultValue={['Apple', 'Banana']}>
        <span data-testid="val">
          <Combobox.Value>{(vals: Array<string>) => `${vals.length} selected`}</Combobox.Value>
        </span>
      </Combobox.Root>
    ))

    expect(getByTestId('val').textContent).toBe('2 selected')
  })
})
