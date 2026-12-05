import { render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Group />', () => {
  it('renders role="group" with visible group label', () => {
    render(() => (
      <Combobox.Root items={['Apple', 'Banana']} inline open>
        <Combobox.List>
          <Combobox.Group>
            <Combobox.GroupLabel>Fruits</Combobox.GroupLabel>
            <Combobox.Item value="Apple">Apple</Combobox.Item>
            <Combobox.Item value="Banana">Banana</Combobox.Item>
          </Combobox.Group>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    const group = screen.getByRole('group')
    expect(group.getAttribute('aria-labelledby')).toBeTruthy()
    expect(screen.getByText('Fruits')).toBeTruthy()
  })

  it('associates group label id with group aria-labelledby', () => {
    render(() => (
      <Combobox.Root items={['Carrot', 'Lettuce']} inline open>
        <Combobox.List>
          <Combobox.Group>
            <Combobox.GroupLabel>Vegetables</Combobox.GroupLabel>
            <Combobox.Item value="Carrot">Carrot</Combobox.Item>
            <Combobox.Item value="Lettuce">Lettuce</Combobox.Item>
          </Combobox.Group>
        </Combobox.List>
      </Combobox.Root>
    ))
    flush()

    const group = screen.getByRole('group')
    const label = screen.getByText('Vegetables')
    expect(group.getAttribute('aria-labelledby')).toBe(label.id)
  })
})
