import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Group />', () => {
  it('renders role="group" with aria-labelledby linked to GroupLabel', () => {
    const { getByRole, getByText } = render(() => (
      <Combobox.Root items={['Apple']} inline open>
        <Combobox.List>
          <Combobox.Group>
            <Combobox.GroupLabel>Fruits</Combobox.GroupLabel>
            <Combobox.Item value="Apple">Apple</Combobox.Item>
          </Combobox.Group>
        </Combobox.List>
      </Combobox.Root>
    ))

    const group = getByRole('group')
    const label = getByText('Fruits')
    expect(group.getAttribute('aria-labelledby')).toBe(label.id)
  })
})
