import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Status />', () => {
  it('renders a polite live status region', () => {
    const { getByRole } = render(() => (
      <Combobox.Root>
        <Combobox.Status>3 results found</Combobox.Status>
      </Combobox.Root>
    ))

    const status = getByRole('status')
    expect(status.getAttribute('aria-live')).toBe('polite')
    expect(status.getAttribute('aria-atomic')).toBe('true')
    expect(status.textContent).toBe('3 results found')
  })
})
