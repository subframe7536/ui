import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Drawer } from '../index'

import {
  closestSnapPointIndex,
  getSnapPointSwipeMovement,
  resolveSnapPointValue,
} from './useDrawerSnapPoints'

afterEach(cleanup)

describe('useDrawerSnapPoints helpers', () => {
  it('returns raw movement when drag does not overshoot the open edge', () => {
    expect(getSnapPointSwipeMovement(100, -40)).toBe(-40)
    expect(getSnapPointSwipeMovement(100, 50)).toBe(50)
  })

  it('returns raw movement at the open edge (nextOffset === 0)', () => {
    expect(getSnapPointSwipeMovement(100, -100)).toBe(-100)
  })

  it('damps movement with square root once drag overshoots the open edge', () => {
    expect(getSnapPointSwipeMovement(100, -116)).toBe(-104)
  })

  it('returns closest value index and keeps first value on ties', () => {
    expect(closestSnapPointIndex([100, 200, 300], 150)).toBe(0)
    expect(closestSnapPointIndex([100, 200, 300], 260)).toBe(2)
  })

  it('returns -1 when there are no values', () => {
    expect(closestSnapPointIndex([], 100)).toBe(-1)
  })

  it('resolves fractional, pixel, and rem snap point units', () => {
    expect(resolveSnapPointValue(0.5, 800, 16)).toBe(400)
    expect(resolveSnapPointValue(250, 800, 16)).toBe(250)
    expect(resolveSnapPointValue('148px', 800, 16)).toBe(148)
    expect(resolveSnapPointValue('10rem', 800, 16)).toBe(160)
    expect(resolveSnapPointValue('invalid', 800, 16)).toBeNull()
    expect(resolveSnapPointValue(Number.NaN, 800, 16)).toBeNull()
  })
})

describe('drawer snap points', () => {
  function mockElementSize(el: HTMLElement, width: number, height: number) {
    Object.defineProperty(el, 'offsetWidth', { configurable: true, value: width })
    Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height })
  }

  it('sets data-expanded when active snap point is 1 and applies --drawer-snap-point-offset', () => {
    const [snapPoint, setSnapPoint] = createSignal<number | string | null>(0.5)

    render(() => (
      <Drawer.Root
        defaultOpen
        snapPoints={[0.5, 1]}
        snapPoint={snapPoint()}
        onSnapPointChange={(next) => setSnapPoint(next)}
      >
        <Drawer.Portal>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Snap Content</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.hasAttribute('data-expanded')).toBe(false)

    setSnapPoint(1)
    flush()
    expect(popup.hasAttribute('data-expanded')).toBe(true)
    expect(popup.style.getPropertyValue('--drawer-snap-point-offset')).toBe('0px')
  })

  it('applies a negative snap point offset to upward drawers', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Root
        open={open()}
        onOpenChange={setOpen}
        swipeDirection="up"
        snapPoints={[0.5, 1]}
        defaultSnapPoint={0.5}
      >
        <Drawer.Portal keepMounted>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Upward Snap</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const popup = screen.getByTestId('popup')
    mockElementSize(viewport, 400, 800)
    mockElementSize(popup, 400, 600)

    setOpen(true)
    flush()

    // With viewportHeight=800, 0.5 => 400px, popupHeight=600 => offset=200px, upward => -200px
    expect(popup.style.getPropertyValue('--drawer-snap-point-offset')).toBe('-200px')
  })

  it('snaps to sequential points on drag when snapToSequentialPoints is enabled', () => {
    const onSnapPointChange = vi.fn<(...args: Array<any>) => any>()
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Root
        open={open()}
        onOpenChange={setOpen}
        snapPoints={['200px', '400px', '600px']}
        defaultSnapPoint="600px"
        snapToSequentialPoints
        onSnapPointChange={onSnapPointChange}
      >
        <Drawer.Portal keepMounted>
          <Drawer.Viewport data-testid="viewport">
            <Drawer.Popup data-testid="popup">Sequential</Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const popup = screen.getByTestId('popup')
    mockElementSize(viewport, 400, 800)
    mockElementSize(popup, 400, 600)

    setOpen(true)
    flush()

    // Drag down ~220px (from 600px toward 400px)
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
      clientY: 320,
      pointerId: 1,
      pointerType: 'mouse',
    })
    fireEvent.pointerUp(popup, {
      buttons: 0,
      clientX: 100,
      clientY: 320,
      pointerId: 1,
      pointerType: 'mouse',
    })

    expect(onSnapPointChange).toHaveBeenCalledWith(
      '400px',
      expect.objectContaining({ reason: 'swipe' }),
    )
    expect(open()).toBe(true)
  })
})
