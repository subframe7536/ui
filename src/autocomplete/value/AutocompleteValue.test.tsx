import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Autocomplete } from '../index'

describe('<Autocomplete.Value />', () => {
  it('displays the current input value and supports render function children', () => {
    const { getByRole, getByTestId } = render(() => (
      <Autocomplete.Root items={['Alpha', 'Beta']} defaultValue="Al">
        <Autocomplete.Input />
        <span data-testid="raw">
          <Autocomplete.Value />
        </span>
        <span data-testid="formatted">
          <Autocomplete.Value>{(v) => `Query: ${v}`}</Autocomplete.Value>
        </span>
      </Autocomplete.Root>
    ))

    expect(getByTestId('raw').textContent).toBe('Al')
    expect(getByTestId('formatted').textContent).toBe('Query: Al')

    fireEvent.input(getByRole('combobox'), { target: { value: 'Beta' } })
    expect(getByTestId('raw').textContent).toBe('Beta')
    expect(getByTestId('formatted').textContent).toBe('Query: Beta')
  })
})
