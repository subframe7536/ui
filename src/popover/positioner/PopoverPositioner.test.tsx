import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Popover } from '../index'

describe('Popover.Positioner, Arrow & Viewport', () => {
  it('applies side, align, positionMethod, and data attributes on Positioner and Arrow', () => {
    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Trigger>Anchor</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            data-testid="positioner"
            side="top"
            align="start"
            sideOffset={8}
            alignOffset={4}
            collisionPadding={10}
            sticky
            positionMethod="fixed"
          >
            <Popover.Popup data-testid="popup">
              <Popover.Arrow data-testid="arrow" />
              <Popover.Viewport data-testid="viewport">Viewport body</Popover.Viewport>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('role')).toBe('presentation')
    expect(positioner.getAttribute('data-side')).toBe('top')
    expect(positioner.getAttribute('data-align')).toBe('start')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.style.position).toBe('fixed')

    const arrow = screen.getByTestId('arrow')
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-side')).toBe('top')
    expect(arrow.getAttribute('data-align')).toBe('start')
    expect(arrow.hasAttribute('data-open')).toBe(true)

    const viewport = screen.getByTestId('viewport')
    const currentChild = viewport.querySelector('[data-current]')
    expect(currentChild).not.toBeNull()
    expect(currentChild?.textContent).toBe('Viewport body')
  })

  it('supports custom anchor element', () => {
    const customAnchor = document.createElement('div')
    document.body.appendChild(customAnchor)

    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Portal>
          <Popover.Positioner data-testid="pos" anchor={customAnchor} side="right" align="end">
            <Popover.Popup>Anchored</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const pos = screen.getByTestId('pos')
    expect(pos.getAttribute('data-side')).toBe('right')
    expect(pos.getAttribute('data-align')).toBe('end')
    customAnchor.remove()
  })

  it('updates Popover.Viewport activation direction when switching triggers', () => {
    const handle = Popover.createHandle<string>()

    render(() => (
      <div>
        <Popover.Trigger handle={handle} id="left-trig" payload="Left">
          Left
        </Popover.Trigger>
        <Popover.Trigger handle={handle} id="right-trig" payload="Right">
          Right
        </Popover.Trigger>
        <Popover.Root handle={handle}>
          {({ payload }) => (
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>
                  <Popover.Viewport data-testid="vp">{payload}</Popover.Viewport>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          )}
        </Popover.Root>
      </div>
    ))

    const leftBtn = screen.getByRole('button', { name: 'Left' })
    const rightBtn = screen.getByRole('button', { name: 'Right' })
    leftBtn.getBoundingClientRect = () => ({
      left: 10,
      top: 10,
      right: 60,
      bottom: 40,
      width: 50,
      height: 30,
      x: 10,
      y: 10,
      toJSON: () => ({}),
    })
    rightBtn.getBoundingClientRect = () => ({
      left: 200,
      top: 10,
      right: 250,
      bottom: 40,
      width: 50,
      height: 30,
      x: 200,
      y: 10,
      toJSON: () => ({}),
    })

    fireEvent.click(leftBtn)
    expect(screen.getByTestId('vp').textContent).toBe('Left')

    fireEvent.click(rightBtn)
    expect(screen.getByTestId('vp').getAttribute('data-activation-direction')).toBe('right')
  })
})
