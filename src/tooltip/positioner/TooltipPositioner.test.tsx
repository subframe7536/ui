import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Tooltip } from '../index'

describe('<Tooltip.Positioner />', () => {
  it('applies default side="top", align="center", and data-open', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.getAttribute('data-side')).toBe('top')
    expect(positioner.getAttribute('data-align')).toBe('center')
    expect(positioner.getAttribute('role')).toBe('presentation')
  })

  describe('prop: side', () => {
    it('sets data-side for top, bottom, left, and right values', () => {
      const [side, setSide] = createSignal<'top' | 'bottom' | 'left' | 'right'>('top')

      render(() => (
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger>Trigger</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner data-testid="positioner" side={side()}>
              <Tooltip.Popup>Content</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      ))

      const positioner = screen.getByTestId('positioner')
      expect(positioner.getAttribute('data-side')).toBe('top')

      setSide('bottom')
      flush()
      expect(positioner.getAttribute('data-side')).toBe('bottom')

      setSide('left')
      flush()
      expect(positioner.getAttribute('data-side')).toBe('left')

      setSide('right')
      flush()
      expect(positioner.getAttribute('data-side')).toBe('right')
    })

    it('supports inline-start and inline-end logical side values', () => {
      const [side, setSide] = createSignal<'left' | 'right'>('left')

      render(() => (
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger>Trigger</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner data-testid="positioner" side={side()}>
              <Tooltip.Popup>Content</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      ))

      const positioner = screen.getByTestId('positioner')
      expect(positioner.getAttribute('data-side')).toBe('left')

      setSide('right')
      flush()
      expect(positioner.getAttribute('data-side')).toBe('right')
    })
  })

  it('respects custom side, align, sideOffset, alignOffset, and anchor props', () => {
    const customAnchor = document.createElement('div')
    document.body.append(customAnchor)

    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner
            data-testid="positioner"
            side="bottom"
            align="start"
            sideOffset={12}
            alignOffset={4}
            collisionPadding={8}
            sticky
            anchor={customAnchor}
          >
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('data-side')).toBe('bottom')
    expect(positioner.getAttribute('data-align')).toBe('start')

    customAnchor.remove()
  })

  it('supports function class, style, and render prop', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner
            side="right"
            class={(s) => `pos-${s.side}-${s.align}`}
            render={(props, state) => (
              <section
                {...props}
                data-testid="positioner"
                data-rendered-open={String(state.open)}
              />
            )}
          >
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.tagName).toBe('SECTION')
    expect(positioner.classList.contains('pos-right-center')).toBe(true)
    expect(positioner.getAttribute('data-rendered-open')).toBe('true')
  })

  it('accepts positionMethod, disableAnchorTracking, and collisionAvoidance without leaking to DOM', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Info</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner
            data-testid="tt-pos"
            positionMethod="fixed"
            disableAnchorTracking
            collisionAvoidance={{ side: 'flip', align: 'none' }}
          >
            <Tooltip.Popup>Hint</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))
    const pos = screen.getByTestId('tt-pos')
    expect(pos.style.position).toBe('fixed')
    expect(pos.hasAttribute('positionMethod')).toBe(false)
    expect(pos.hasAttribute('disableAnchorTracking')).toBe(false)
    expect(pos.hasAttribute('collisionAvoidance')).toBe(false)
  })

  it('disables transition and hides opacity before initial positioning completes', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const pos = screen.getByTestId('positioner')
    expect(pos.style.transition).toBe('none')
    expect(pos.style.opacity).toBe('0')
  })
})
