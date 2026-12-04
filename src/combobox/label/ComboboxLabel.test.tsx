import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Label />', () => {
  it('associates the label with the combobox input via aria-labelledby and htmlFor', () => {
    const { getByText, getByRole } = render(() => (
      <Combobox.Root items={['Apple']}>
        <Combobox.Label>Fruit</Combobox.Label>
        <Combobox.Input />
      </Combobox.Root>
    ))

    const label = getByText('Fruit') as HTMLLabelElement
    const input = getByRole('combobox')
    expect(label.getAttribute('for')).toBe(input.id)
    expect(input.getAttribute('aria-labelledby')).toBe(label.id)
  })
})
