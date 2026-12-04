import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Positioner', () => {
  it('renders positioning data attributes and merges user inline styles', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Pick" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            data-testid="positioner"
            side="top"
            align="end"
            style={(state) => ({ 'z-index': state.open ? '50' : '0' })}
          >
            <Select.Popup>
              <Select.Item value="a">Alpha</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('role')).toBe('presentation')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.getAttribute('data-side')).toBe('top')
    expect(positioner.getAttribute('data-align')).toBe('end')
    expect(positioner.style.zIndex).toBe('50')
  })
})
