import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Drawer } from '../index'

afterEach(cleanup)

function mockSize(el: HTMLElement, width: number, height: number) {
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: width })
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height })
}

describe('drawer.Viewport swipe dismissal', () => {
  it('dismisses on downward swipe exceeding threshold and emits reason="swipe"', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Backdrop data-testid="backdrop" />
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Swipe me</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    const backdrop = screen.getByTestId('backdrop')
    mockSize(popup, 300, 200)

    fireEvent.pointerDown(popup, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 220,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(popup.hasAttribute('data-swiping')).toBe(true)
    expect(backdrop.hasAttribute('data-swiping')).toBe(true)

    fireEvent.pointerUp(popup, {
      buttons: 0,
      clientX: 100,
      clientY: 220,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.objectContaining({ reason: 'swipe' }))
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('stays open when swipe distance is below threshold', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Swipe me</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    mockSize(popup, 300, 200)

    fireEvent.pointerDown(popup, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 120,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(popup, {
      buttons: 0,
      clientX: 100,
      clientY: 120,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.getByTestId('popup')).toBeTruthy()
  })

  it('dismisses on fast velocity flick even when distance is below threshold', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Swipe me fast</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    mockSize(popup, 300, 200)

    fireEvent.pointerDown(popup, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 100,
      clientY: 135,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(popup, {
      buttons: 0,
      clientX: 100,
      clientY: 135,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.objectContaining({ reason: 'swipe' }))
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('dismisses horizontal drawer on right swipe', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="right" onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Right Drawer</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    mockSize(popup, 200, 400)

    fireEvent.pointerDown(popup, {
      button: 0,
      buttons: 1,
      clientX: 50,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 50,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(popup, {
      buttons: 1,
      clientX: 180,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(popup, {
      buttons: 0,
      clientX: 180,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.objectContaining({ reason: 'swipe' }))
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('does not start non-touch pointer swipes from Drawer.Content or data-base-ui-swipe-ignore', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Drawer.Root defaultOpen swipeDirection="down" onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">
              <Drawer.Content data-testid="content">Selectable text</Drawer.Content>
              <div data-testid="ignored" data-base-ui-swipe-ignore="">
                Ignored area
              </div>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    const content = screen.getByTestId('content')
    const ignored = screen.getByTestId('ignored')
    mockSize(popup, 300, 200)

    fireEvent.pointerDown(content, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(content, {
      buttons: 1,
      clientX: 100,
      clientY: 260,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(content, {
      buttons: 0,
      clientX: 100,
      clientY: 260,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onOpenChange).not.toHaveBeenCalled()

    fireEvent.pointerDown(ignored, {
      button: 0,
      buttons: 1,
      clientX: 100,
      clientY: 100,
      pointerId: 2,
      pointerType: 'mouse',
    })
    fireEvent.pointerMove(ignored, {
      buttons: 1,
      clientX: 100,
      clientY: 260,
      pointerId: 2,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(ignored, {
      buttons: 0,
      clientX: 100,
      clientY: 260,
      pointerId: 2,
      pointerType: 'mouse',
    })

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.getByTestId('popup')).toBeTruthy()
  })
})
