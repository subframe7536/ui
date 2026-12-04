import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Arrow />', () => {
  it('renders inside Positioner with aria-hidden and data-side', () => {
    render(() => (
      <Combobox.Root items={['Apple']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner side="bottom">
            <Combobox.Popup>
              <Combobox.Arrow data-testid="arrow" />
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const arrow = screen.getByTestId('arrow')
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-side')).toBe('bottom')
    expect(arrow.hasAttribute('data-open')).toBe(true)
  })
})
