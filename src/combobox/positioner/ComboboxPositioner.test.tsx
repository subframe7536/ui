import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../index'

describe('<Combobox.Positioner />', () => {
  it('renders with side and align data attributes', () => {
    render(() => (
      <Combobox.Root items={['Apple']} defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner data-testid="pos" side="top" align="end">
            <Combobox.Popup>Content</Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))

    const pos = screen.getByTestId('pos')
    expect(pos.getAttribute('data-side')).toBe('top')
    expect(pos.getAttribute('data-align')).toBe('end')
    expect(pos.hasAttribute('data-open')).toBe(true)
  })

  it('accepts collisionAvoidance, collisionBoundary, and disableAnchorTracking without leaking to DOM', () => {
    render(() => (
      <Combobox.Root defaultOpen>
        <Combobox.Input />
        <Combobox.Portal>
          <Combobox.Positioner
            data-testid="cb-pos"
            collisionBoundary="clipping-ancestors"
            collisionAvoidance={{ side: 'none', align: 'shift' }}
            disableAnchorTracking
          >
            <Combobox.Popup>
              <Combobox.Item value="a">A</Combobox.Item>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    ))
    const pos = screen.getByTestId('cb-pos')
    expect(pos.hasAttribute('collisionAvoidance')).toBe(false)
    expect(pos.hasAttribute('collisionBoundary')).toBe(false)
    expect(pos.hasAttribute('disableAnchorTracking')).toBe(false)
  })
})
