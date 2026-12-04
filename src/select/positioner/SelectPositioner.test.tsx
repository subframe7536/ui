import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Select } from '../index'

describe('select.Positioner', () => {
  it('defaults alignItemWithTrigger to true with data-side="none"', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner data-testid="positioner" side="top" align="end">
            <Select.Popup>
              <Select.Item value="a">A</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('role')).toBe('presentation')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.getAttribute('data-side')).toBe('none')
    expect(positioner.getAttribute('data-align')).toBe('end')
  })

  it('renders positioning data attributes, merges styles, and respects alignItemWithTrigger={false}', () => {
    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            data-testid="positioner"
            alignItemWithTrigger={false}
            side="top"
            align="end"
            positionMethod="absolute"
            arrowPadding={8}
            collisionPadding={{ top: 10, bottom: 10 }}
            collisionBoundary="clipping-ancestors"
            collisionAvoidance={{ side: 'none', align: 'shift' }}
            sticky
            disableAnchorTracking
            style={{ 'z-index': '50' }}
          >
            <Select.Popup>
              <Select.Item value="a">A</Select.Item>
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
    expect(positioner.style.position).toBe('absolute')
    // Ensure positioning props are omitted from the DOM element
    expect(positioner.hasAttribute('alignItemWithTrigger')).toBe(false)
    expect(positioner.hasAttribute('positionMethod')).toBe(false)
    expect(positioner.hasAttribute('collisionAvoidance')).toBe(false)
    expect(positioner.hasAttribute('disableAnchorTracking')).toBe(false)
    expect(positioner.hasAttribute('sticky')).toBe(false)
  })
})
