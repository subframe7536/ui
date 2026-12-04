import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { SCROLL_TIMEOUT } from '../constants'
import {
  ScrollArea,
  ScrollAreaScrollbarCssVars,
  ScrollAreaScrollbarDataAttributes,
  ScrollAreaThumbDataAttributes,
} from '../index'

function mockMetrics(
  el: HTMLElement,
  metrics: {
    clientWidth?: number
    clientHeight?: number
    scrollWidth?: number
    scrollHeight?: number
    offsetWidth?: number
    offsetHeight?: number
  },
): void {
  for (const [key, value] of Object.entries(metrics)) {
    if (value !== undefined) {
      Object.defineProperty(el, key, {
        configurable: true,
        value,
      })
    }
  }
}

function mockRect(el: HTMLElement, rect: Partial<DOMRect>): void {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    x: rect.left ?? 0,
    y: rect.top ?? 0,
    left: rect.left ?? 0,
    top: rect.top ?? 0,
    right: (rect.left ?? 0) + (rect.width ?? 0),
    bottom: (rect.top ?? 0) + (rect.height ?? 0),
    width: rect.width ?? 0,
    height: rect.height ?? 0,
    toJSON() {
      return this
    },
  } as DOMRect)
}

describe('<ScrollArea.Scrollbar /> & <ScrollArea.Thumb />', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('is unmounted when there is no overflow unless keepMounted is true', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport" />
        <ScrollArea.Scrollbar data-testid="default-sb" />
        <ScrollArea.Scrollbar keepMounted data-testid="kept-sb" />
      </ScrollArea.Root>
    ))

    expect(screen.queryByTestId('default-sb')).toBeNull()
    const kept = screen.getByTestId('kept-sb')
    expect(kept.getAttribute('aria-hidden')).toBe('true')
    expect(kept.getAttribute(ScrollAreaScrollbarDataAttributes.orientation)).toBe('vertical')
  })

  it('allows overriding aria-hidden and sets horizontal orientation attribute', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Scrollbar
          keepMounted
          orientation="horizontal"
          aria-hidden={undefined}
          data-testid="scrollbar"
        >
          <ScrollArea.Thumb data-testid="thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const scrollbar = screen.getByTestId('scrollbar')
    const thumb = screen.getByTestId('thumb')
    expect(scrollbar.hasAttribute('aria-hidden')).toBe(false)
    expect(scrollbar.getAttribute(ScrollAreaScrollbarDataAttributes.orientation)).toBe('horizontal')
    expect(thumb.getAttribute(ScrollAreaThumbDataAttributes.orientation)).toBe('horizontal')
  })

  it('sets data-scrolling per axis and clears after SCROLL_TIMEOUT', () => {
    vi.useFakeTimers()

    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport">
          <div />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted data-testid="vertical">
          <ScrollArea.Thumb data-testid="thumb-y" />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal" keepMounted data-testid="horizontal">
          <ScrollArea.Thumb data-testid="thumb-x" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const vertical = screen.getByTestId('vertical')
    const horizontal = screen.getByTestId('horizontal')
    const thumbY = screen.getByTestId('thumb-y')
    const thumbX = screen.getByTestId('thumb-x')

    mockMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 1000,
      scrollHeight: 1000,
    })

    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 10
    fireEvent.scroll(viewport)
    flush()

    expect(vertical.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(true)
    expect(thumbY.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(true)
    expect(horizontal.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(false)
    expect(thumbX.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)

    vi.advanceTimersByTime(SCROLL_TIMEOUT - 1)
    flush()
    expect(vertical.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(true)

    fireEvent.pointerEnter(viewport)
    viewport.scrollLeft = 10
    fireEvent.scroll(viewport)
    flush()

    vi.advanceTimersByTime(1)
    flush()
    expect(vertical.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(false)
    expect(horizontal.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(true)

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(horizontal.hasAttribute(ScrollAreaScrollbarDataAttributes.scrolling)).toBe(false)
  })

  it('computes thumb size CSS variables and jumps scroll position on track pointerDown', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport">
          <div />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted data-testid="scrollbar-y">
          <ScrollArea.Thumb data-testid="thumb-y" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const scrollbarY = screen.getByTestId('scrollbar-y')
    const thumbY = screen.getByTestId('thumb-y')

    mockMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 1000,
    })
    mockMetrics(scrollbarY, { offsetWidth: 10, offsetHeight: 200 })
    mockMetrics(thumbY, { offsetWidth: 10, offsetHeight: 40 })
    mockRect(scrollbarY, { left: 190, top: 0, width: 10, height: 200 })

    fireEvent.scroll(viewport)
    flush()

    expect(
      scrollbarY.style.getPropertyValue(ScrollAreaScrollbarCssVars.scrollAreaThumbHeight),
    ).toBe('40px')

    // Click halfway down the track (clientY = 100 -> clickPosition = 100 - 0 - 20 = 80, maxThumbOffset = 160 -> ratio = 0.5 -> scrollTop = 400)
    fireEvent.pointerDown(scrollbarY, { button: 0, pointerId: 1, clientY: 100 })
    flush()

    expect(viewport.scrollTop).toBe(400)
  })

  it('jumps horizontal scroll position on track pointerDown in RTL', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <ScrollArea.Root>
          <ScrollArea.Viewport data-testid="viewport" />
          <ScrollArea.Scrollbar orientation="horizontal" keepMounted data-testid="scrollbar-x">
            <ScrollArea.Thumb data-testid="thumb-x" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </DirectionProvider>
    ))

    const viewport = screen.getByTestId('viewport')
    const scrollbarX = screen.getByTestId('scrollbar-x')
    const thumbX = screen.getByTestId('thumb-x')

    mockMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 1000,
      scrollHeight: 200,
    })
    mockMetrics(scrollbarX, { offsetWidth: 200, offsetHeight: 10 })
    mockMetrics(thumbX, { offsetWidth: 40, offsetHeight: 10 })
    mockRect(scrollbarX, { left: 0, top: 190, width: 200, height: 10 })

    fireEvent.pointerDown(scrollbarX, { button: 0, pointerId: 1, clientX: 20 })
    flush()

    // clickPosition = 20 - 0 - 20 = 0 -> scrollRatio = 0 -> RTL scrollLeft = -(1 - 0) * 800 = -800
    expect(viewport.scrollLeft).toBe(-800)
  })

  it('supports thumb pointer drag with pointer capture and release', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport" />
        <ScrollArea.Scrollbar orientation="vertical" keepMounted data-testid="scrollbar-y">
          <ScrollArea.Thumb data-testid="thumb-y" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const scrollbarY = screen.getByTestId('scrollbar-y')
    const thumbY = screen.getByTestId('thumb-y')

    mockMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 1000,
    })
    mockMetrics(scrollbarY, { offsetWidth: 10, offsetHeight: 200 })
    mockMetrics(thumbY, { offsetWidth: 10, offsetHeight: 40 })

    let capturedId: number | null = null
    thumbY.setPointerCapture = vi.fn<(...args: Array<any>) => any>((id: number) => {
      capturedId = id
    })
    thumbY.hasPointerCapture = vi.fn<(...args: Array<any>) => any>(
      (id: number) => capturedId === id,
    )
    thumbY.releasePointerCapture = vi.fn<(...args: Array<any>) => any>((id: number) => {
      if (capturedId === id) {
        capturedId = null
      }
    })

    fireEvent.pointerDown(thumbY, { button: 0, pointerId: 7, clientY: 20 })
    expect(thumbY.setPointerCapture).toHaveBeenCalledWith(7)

    // Drag down by 80px (maxThumbOffset = 160 -> ratio = 0.5 -> scrollTop = 400)
    fireEvent.pointerMove(thumbY, { pointerId: 7, buttons: 1, clientY: 100 })
    flush()

    expect(viewport.scrollTop).toBe(400)
    expect(thumbY.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(true)

    fireEvent.pointerUp(thumbY, { pointerId: 7 })
    flush()

    expect(thumbY.releasePointerCapture).toHaveBeenCalledWith(7)
    expect(thumbY.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)
  })

  it('forwards wheel events on the scrollbar track to the viewport', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport" />
        <ScrollArea.Scrollbar orientation="vertical" keepMounted data-testid="scrollbar-y">
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const scrollbarY = screen.getByTestId('scrollbar-y')

    mockMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 1000,
    })

    const wheelEvent = new WheelEvent('wheel', { deltaY: 120, cancelable: true })
    scrollbarY.dispatchEvent(wheelEvent)
    flush()

    expect(wheelEvent.defaultPrevented).toBe(true)
    expect(viewport.scrollTop).toBe(120)
  })

  it('throws when Scrollbar or Thumb is rendered outside its required context', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => render(() => <ScrollArea.Scrollbar />)).toThrow(
      /useScrollAreaRootContext must be used/,
    )
    expect(() =>
      render(() => (
        <ScrollArea.Root>
          <ScrollArea.Thumb />
        </ScrollArea.Root>
      )),
    ).toThrow(/useScrollAreaScrollbarContext must be used/)
  })
})
