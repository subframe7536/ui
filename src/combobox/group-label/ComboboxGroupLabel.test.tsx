import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.GroupLabel />', () => {
  it('renders with role="presentation" and unique id', () => {
    const { getByText } = render(() => (
      <Combobox.Root inline open>
        <Combobox.List>
          <Combobox.Group>
            <Combobox.GroupLabel>Category</Combobox.GroupLabel>
          </Combobox.Group>
        </Combobox.List>
      </Combobox.Root>
    ))

    const label = getByText('Category')
    expect(label.getAttribute('role')).toBe('presentation')
    expect(label.id).toBeTruthy()
  })
})
