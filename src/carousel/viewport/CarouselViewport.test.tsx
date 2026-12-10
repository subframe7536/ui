import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Carousel } from '..'
import type { CarouselRootChangeEventDetails } from '..'

type OnIndexChange = (index: number, eventDetails: CarouselRootChangeEventDetails) => void

function mockHorizontalLayout(
  viewport: HTMLElement,
  slides: ReadonlyArray<HTMLElement>,
  slideWidth = 300,
) {
  Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: slideWidth })
  Object.defineProperty(viewport, 'scrollWidth', {
    configurable: true,
    value: slideWidth * slides.length,
  })
  Object.defineProperty(viewport, 'getBoundingClientRect', {
    configurable: true,
    value: () => ({
      left: 0,
      right: slideWidth,
      top: 0,
      bottom: 200,
      width: slideWidth,
      height: 200,
      x: 0,
      y: 0,
      toJSON: () => {},
    }),
  })

  slides.forEach((slide, i) => {
    Object.defineProperty(slide, 'getBoundingClientRect', {
      configurable: true,
      value: () => {
        const left = i * slideWidth - viewport.scrollLeft
        return {
          left,
          right: left + slideWidth,
          top: 0,
          bottom: 200,
          width: slideWidth,
          height: 200,
          x: left,
          y: 0,
          toJSON: () => {},
        }
      },
    })
  })
}

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('<Carousel.Viewport />', () => {
  it('applies functional scroll-snap styles and updates active index on scrollend', () => {
    const onIndexChange = vi.fn<OnIndexChange>()
    render(() => (
      <Carousel.Root aria-label="Scrollable" onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="viewport">
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Slide 2</Carousel.Item>
            <Carousel.Item data-testid="slide-2">Slide 3</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const slides = [
      screen.getByTestId('slide-0'),
      screen.getByTestId('slide-1'),
      screen.getByTestId('slide-2'),
    ]

    expect(viewport.style.overflowX).toBe('auto')
    expect(viewport.style.overflowY).toBe('hidden')
    expect(viewport.style.scrollSnapType).toBe('x mandatory')

    mockHorizontalLayout(viewport, slides, 300)

    viewport.scrollLeft = 300
    viewport.dispatchEvent(new Event('scrollend'))
    flush()

    expect(slides[1]!.getAttribute('data-active')).toBe('')
    expect(slides[1]!.getAttribute('data-in-view')).toBe('')
    expect(slides[0]!.getAttribute('data-in-view')).toBeNull()
    expect(onIndexChange).toHaveBeenLastCalledWith(1, expect.objectContaining({ reason: 'scroll' }))
  })

  it('falls back to timeout-manager when scrollend is not dispatched', () => {
    vi.useFakeTimers()
    const onIndexChange = vi.fn<OnIndexChange>()
    render(() => (
      <Carousel.Root aria-label="Fallback scroll" onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="viewport">
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Slide 2</Carousel.Item>
            <Carousel.Item data-testid="slide-2">Slide 3</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const slides = [
      screen.getByTestId('slide-0'),
      screen.getByTestId('slide-1'),
      screen.getByTestId('slide-2'),
    ]
    mockHorizontalLayout(viewport, slides, 300)

    viewport.scrollLeft = 600
    fireEvent.scroll(viewport)
    vi.advanceTimersByTime(200)
    flush()

    expect(slides[2]!.getAttribute('data-active')).toBe('')
    expect(onIndexChange).toHaveBeenLastCalledWith(2, expect.objectContaining({ reason: 'scroll' }))
  })

  it('supports pointer-drag scrolling by default and advances on short swipe drags', () => {
    const onIndexChange = vi.fn<OnIndexChange>()
    render(() => (
      <Carousel.Root aria-label="Draggable" onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="viewport">
          <Carousel.Track data-testid="track">
            <Carousel.Item data-testid="slide-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Slide 2</Carousel.Item>
            <Carousel.Item data-testid="slide-2">Slide 3</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const track = screen.getByTestId('track')
    const slides = [
      screen.getByTestId('slide-0'),
      screen.getByTestId('slide-1'),
      screen.getByTestId('slide-2'),
    ]
    mockHorizontalLayout(viewport, slides, 300)

    // Drag 80px (< 50% of 300px slide width) — should still advance via swipe threshold
    fireEvent.pointerDown(viewport, { button: 0, pointerId: 1, pointerType: 'mouse', clientX: 200 })
    fireEvent.pointerMove(window, { pointerId: 1, pointerType: 'mouse', clientX: 120 })
    flush()

    expect(viewport.getAttribute('data-dragging')).toBe('')
    expect(track.getAttribute('data-dragging')).toBe('')
    expect(viewport.style.scrollSnapType).toBe('none')
    expect(viewport.scrollLeft).toBe(80)

    fireEvent.pointerUp(window, { pointerId: 1, pointerType: 'mouse', clientX: 120 })
    flush()

    expect(viewport.getAttribute('data-dragging')).toBeNull()
    expect(slides[1]!.getAttribute('data-active')).toBe('')
    expect(onIndexChange).toHaveBeenLastCalledWith(
      1,
      expect.objectContaining({ reason: 'pointer' }),
    )
  })

  it('disables pointer dragging when draggable={false} or disabled={true}', () => {
    const onIndexChange = vi.fn<OnIndexChange>()
    const { unmount } = render(() => (
      <Carousel.Root aria-label="No drag" draggable={false} onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="viewport">
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Slide 2</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const slides = [screen.getByTestId('slide-0'), screen.getByTestId('slide-1')]
    mockHorizontalLayout(viewport, slides, 300)

    fireEvent.pointerDown(viewport, { button: 0, pointerId: 1, pointerType: 'mouse', clientX: 250 })
    fireEvent.pointerMove(window, { pointerId: 1, pointerType: 'mouse', clientX: 0 })
    fireEvent.pointerUp(window, { pointerId: 1, pointerType: 'mouse', clientX: 0 })
    flush()

    expect(viewport.getAttribute('data-draggable')).toBeNull()
    expect(viewport.getAttribute('data-dragging')).toBeNull()
    expect(viewport.scrollLeft).toBe(0)
    expect(onIndexChange).not.toHaveBeenCalled()
    unmount()

    render(() => (
      <Carousel.Root aria-label="Disabled viewport" disabled onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="disabled-viewport">
          <Carousel.Track>
            <Carousel.Item data-testid="d-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="d-1">Slide 2</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const disabledViewport = screen.getByTestId('disabled-viewport')
    expect(disabledViewport.style.overflowX).toBe('hidden')
    expect(disabledViewport.style.overflowY).toBe('hidden')

    fireEvent.pointerDown(disabledViewport, {
      button: 0,
      pointerId: 2,
      pointerType: 'mouse',
      clientX: 250,
    })
    fireEvent.pointerMove(window, { pointerId: 2, pointerType: 'mouse', clientX: 0 })
    fireEvent.pointerUp(window, { pointerId: 2, pointerType: 'mouse', clientX: 0 })
    flush()

    expect(disabledViewport.getAttribute('data-dragging')).toBeNull()
    expect(onIndexChange).not.toHaveBeenCalled()
  })

  it('moves by multiples of step when dragging', () => {
    const onIndexChange = vi.fn<OnIndexChange>()
    render(() => (
      <Carousel.Root aria-label="Multi-step drag" step={2} onIndexChange={onIndexChange}>
        <Carousel.Viewport data-testid="viewport">
          <Carousel.Track>
            <Carousel.Item data-testid="slide-0">Slide 1</Carousel.Item>
            <Carousel.Item data-testid="slide-1">Slide 2</Carousel.Item>
            <Carousel.Item data-testid="slide-2">Slide 3</Carousel.Item>
            <Carousel.Item data-testid="slide-3">Slide 4</Carousel.Item>
            <Carousel.Item data-testid="slide-4">Slide 5</Carousel.Item>
          </Carousel.Track>
        </Carousel.Viewport>
      </Carousel.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const slides = [
      screen.getByTestId('slide-0'),
      screen.getByTestId('slide-1'),
      screen.getByTestId('slide-2'),
      screen.getByTestId('slide-3'),
      screen.getByTestId('slide-4'),
    ]
    mockHorizontalLayout(viewport, slides, 300)

    expect(viewport.getAttribute('data-draggable')).toBe('')

    // Drag 200px (> 50% of 1 slide width, closestIndex = 1) — should snap to step=2 (index 2)
    fireEvent.pointerDown(viewport, { button: 0, pointerId: 1, pointerType: 'mouse', clientX: 250 })
    fireEvent.pointerMove(window, { pointerId: 1, pointerType: 'mouse', clientX: 50 })
    fireEvent.pointerUp(window, { pointerId: 1, pointerType: 'mouse', clientX: 50 })
    flush()

    expect(onIndexChange).toHaveBeenLastCalledWith(
      2,
      expect.objectContaining({ reason: 'pointer' }),
    )
  })
})
