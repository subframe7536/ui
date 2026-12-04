import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Drawer } from '../index'

afterEach(cleanup)

function mockSize(el: HTMLElement, width: number, height: number) {
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: width })
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height })
}

describe('drawer.SwipeArea', () => {
  it('opens the drawer when swiped in the opposite of root swipeDirection', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.SwipeArea data-testid="swipe-area" />
        <Drawer.Portal keepMounted>
          <Drawer.Backdrop data-testid="backdrop" />
          <Drawer.Viewport>
            <Drawer.Popup data-testid="popup">Content</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const swipeArea = screen.getByTestId('swipe-area')
    const popup = screen.getByTestId('popup')
    mockSize(popup, 300, 200)

    expect(swipeArea.getAttribute('data-swipe-direction')).toBe('up')
    expect(swipeArea.hasAttribute('data-closed')).toBe(true)

    fireEvent.pointerDown(swipeArea, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 300,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(swipeArea, {
      buttons: 1,
      clientX: 100,
      clientY: 150,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(swipeArea.hasAttribute('data-swiping')).toBe(true)

    fireEvent.pointerUp(swipeArea, {
      buttons: 0,
      clientX: 100,
      clientY: 150,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'swipe' }))
    expect(swipeArea.hasAttribute('data-open')).toBe(true)
    expect(popup.hasAttribute('data-open')).toBe(true)
  })

  it('does not open when disabled', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.SwipeArea disabled data-testid="swipe-area" />
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup>Content</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const swipeArea = screen.getByTestId('swipe-area')
    expect(swipeArea.hasAttribute('data-disabled')).toBe(true)

    fireEvent.pointerDown(swipeArea, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 300,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(swipeArea, {
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(swipeArea, {
      buttons: 0,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('respects custom swipeDirection', () => {
    render(() => (
      <Drawer.Root swipeDirection="left">
        <Drawer.SwipeArea swipeDirection="right" data-testid="swipe-area" />
        <Drawer.Portal keepMounted>
          <Drawer.Viewport>
            <Drawer.Popup data-testid="popup">Left Drawer</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const swipeArea = screen.getByTestId('swipe-area')
    const popup = screen.getByTestId('popup')
    mockSize(popup, 200, 400)

    expect(swipeArea.getAttribute('data-swipe-direction')).toBe('right')

    fireEvent.pointerDown(swipeArea, {
      button: 0,
      buttons: 1,
      clientX: 10,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(swipeArea, {
      buttons: 1,
      clientX: 160,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(swipeArea, {
      buttons: 0,
      clientX: 160,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(popup.hasAttribute('data-open')).toBe(true)
  })
})
