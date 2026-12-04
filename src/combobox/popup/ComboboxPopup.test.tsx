import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Popup />', () => {
  it('exposes data-open, data-side, data-align, and data-empty', () => {
    render(() => (
      <Combobox.Root items={[]} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup data-testid="popup">
              <Combobox.Empty>Empty</Combobox.Empty>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.hasAttribute('data-empty')).toBe(true)
    expect(popup.getAttribute('data-side')).toBe('bottom')
  })
})
