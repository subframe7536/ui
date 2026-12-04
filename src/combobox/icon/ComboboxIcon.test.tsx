import { render } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Icon />', () => {
  it('renders default icon content with aria-hidden', () => {
    const { getByTestId } = render(() => (
      <Combobox.Root>
        <Combobox.Icon data-testid="icon" />
      </Combobox.Root>
    ))

    const icon = getByTestId('icon')
    expect(icon.getAttribute('aria-hidden')).toBe('true')
    expect(icon.textContent).toBe('▼')
  })
})
