import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Backdrop />', () => {
  it('renders with role presentation and data-open when open', () => {
    render(() => (
      <Combobox.Root items={['Apple']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Backdrop data-testid="backdrop" />
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.hasAttribute('data-open')).toBe(true)
  })
})
