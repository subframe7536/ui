import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Item />', () => {
  it('exposes data-selected, data-highlighted, and data-disabled', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const { getByRole } = render(() => (
      <Combobox.Root
        items={['One', 'Two']}
        defaultValue="One"
        inline
        open
        onValueChange={onValueChange}
      >
        <Combobox.List>
          <Combobox.Item value="One">One</Combobox.Item>
          <Combobox.Item value="Two" disabled>
            Two
          </Combobox.Item>
        </Combobox.List>
      </Combobox.Root>
    ))

    const one = getByRole('option', { name: 'One' })
    const two = getByRole('option', { name: 'Two' })

    expect(one.hasAttribute('data-selected')).toBe(true)
    expect(one.getAttribute('aria-selected')).toBe('true')
    expect(two.hasAttribute('data-disabled')).toBe(true)
    expect(two.getAttribute('aria-disabled')).toBe('true')

    fireEvent.mouseMove(one)
    expect(one.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.click(two)
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
