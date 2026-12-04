import { fireEvent, render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Autocomplete } from '../index'

describe('<Autocomplete.Item />', () => {
  it('renders without aria-selected or data-selected in autocomplete mode', () => {
    const { getByRole } = render(() => (
      <Autocomplete.Root items={['Alpha', 'Beta']} inline open>
        <Autocomplete.List>
          <Autocomplete.Item value="Alpha">Alpha</Autocomplete.Item>
          <Autocomplete.Item value="Beta" disabled>
            Beta
          </Autocomplete.Item>
        </Autocomplete.List>
      </Autocomplete.Root>
    ))

    const alpha = getByRole('option', { name: 'Alpha' })
    const beta = getByRole('option', { name: 'Beta' })

    expect(alpha.getAttribute('aria-selected')).toBeNull()
    expect(alpha.hasAttribute('data-selected')).toBe(false)
    expect(beta.hasAttribute('data-disabled')).toBe(true)

    fireEvent.mouseMove(alpha)
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
  })
})
