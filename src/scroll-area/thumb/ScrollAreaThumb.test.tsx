import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SCROLL_TIMEOUT } from '../constants'
import { ScrollArea, ScrollAreaScrollbarCssVars, ScrollAreaThumbDataAttributes } from '../index'

function defineThumbPointerCapture(thumb: HTMLElement) {
  let capturedId: number | null = null
  Object.defineProperties(thumb, {
    setPointerCapture: {
      configurable: true,
      value: (pointerId: number) => {
        capturedId = pointerId
      },
    },
    hasPointerCapture: {
      configurable: true,
      value: (pointerId: number) => pointerId === capturedId,
    },
    releasePointerCapture: {
      configurable: true,
      value: (pointerId: number) => {
        if (pointerId === capturedId) {
          capturedId = null
        }
      },
    },
  })
  return {
    dropCapture() {
      capturedId = null
    },
  }
}

describe('<ScrollArea.Thumb />', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('renders orientation attribute, CSS var dimension style, and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted>
          <ScrollArea.Thumb
            data-testid="v-thumb"
            ref={(el) => {
              capturedRef = el
            }}
          />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal" keepMounted>
          <ScrollArea.Thumb data-testid="h-thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const vThumb = screen.getByTestId('v-thumb')
    const hThumb = screen.getByTestId('h-thumb')

    expect(vThumb.tagName).toBe('DIV')
    expect(capturedRef).toBe(vThumb)
    expect(vThumb.getAttribute(ScrollAreaThumbDataAttributes.orientation)).toBe('vertical')
    expect(vThumb.style.height).toBe(`var(${ScrollAreaScrollbarCssVars.scrollAreaThumbHeight})`)

    expect(hThumb.getAttribute(ScrollAreaThumbDataAttributes.orientation)).toBe('horizontal')
    expect(hThumb.style.width).toBe(`var(${ScrollAreaScrollbarCssVars.scrollAreaThumbWidth})`)
  })

  it('handles a thumb gesture safely when no viewport is mounted', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Scrollbar keepMounted>
          <ScrollArea.Thumb data-testid="thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const thumb = screen.getByTestId('thumb')
    Object.defineProperties(thumb, {
      setPointerCapture: { configurable: true, value: () => {} },
      hasPointerCapture: { configurable: true, value: () => false },
    })

    fireEvent.pointerDown(thumb, { button: 0, clientY: 0, pointerId: 1 })
    fireEvent.pointerMove(thumb, { clientY: 20, pointerId: 1, buttons: 1 })

    expect(thumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)
    expect(thumb.style.transform).toBe('')

    fireEvent.pointerUp(thumb, { pointerId: 1 })
    expect(thumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)
  })

  it('handles the scrollbar or viewport unmounting during pointer callbacks without throwing', () => {
    const [showScrollbar, setShowScrollbar] = createSignal(true)
    const [showViewport, setShowViewport] = createSignal(true)

    render(() => (
      <ScrollArea.Root>
        <Show when={showViewport()}>
          <ScrollArea.Viewport
            data-testid="viewport"
            style={{ 'scroll-snap-type': 'y mandatory' }}
          />
        </Show>
        <Show when={showScrollbar()}>
          <ScrollArea.Scrollbar keepMounted data-testid="scrollbar">
            <ScrollArea.Thumb
              data-testid="thumb"
              onPointerMove={() => {
                setShowScrollbar(false)
                flush()
              }}
              onPointerUp={() => {
                setShowViewport(false)
                flush()
              }}
            />
          </ScrollArea.Scrollbar>
        </Show>
      </ScrollArea.Root>
    ))

    const thumb = screen.getByTestId('thumb')
    defineThumbPointerCapture(thumb)

    fireEvent.pointerDown(thumb, { button: 0, clientY: 0, pointerId: 1 })
    expect(() =>
      fireEvent.pointerMove(thumb, { clientY: 20, pointerId: 1, buttons: 1 }),
    ).not.toThrow()
    expect(screen.queryByTestId('scrollbar')).toBeNull()
  })

  it('disables viewport scroll snap while dragging and restores it on release or cancel', () => {
    render(() => (
      <ScrollArea.Root style={{ width: '200px', height: '200px' }}>
        <ScrollArea.Viewport
          data-testid="viewport"
          style={{ width: '100%', height: '100%', 'scroll-snap-type': 'y mandatory' }}
        >
          <div style={{ width: '200px', height: '1000px' }} />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted>
          <ScrollArea.Thumb data-testid="thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const thumb = screen.getByTestId('thumb')
    defineThumbPointerCapture(thumb)

    fireEvent.pointerDown(thumb, { button: 0, clientY: 0, pointerId: 1 })
    expect(viewport.style.getPropertyValue('scroll-snap-type')).toBe('none')

    fireEvent.pointerUp(thumb, { pointerId: 1 })
    expect(viewport.style.getPropertyValue('scroll-snap-type')).toBe('y mandatory')

    fireEvent.pointerDown(thumb, { button: 0, clientY: 0, pointerId: 1 })
    expect(viewport.style.getPropertyValue('scroll-snap-type')).toBe('none')

    fireEvent.pointerCancel(thumb, { pointerId: 1 })
    expect(viewport.style.getPropertyValue('scroll-snap-type')).toBe('y mandatory')
  })

  it('ignores non-primary pointer presses', () => {
    render(() => (
      <ScrollArea.Root style={{ width: '200px', height: '200px' }}>
        <ScrollArea.Viewport
          data-testid="viewport"
          style={{ width: '100%', height: '100%', 'scroll-snap-type': 'y mandatory' }}
        >
          <div style={{ width: '200px', height: '1000px' }} />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted>
          <ScrollArea.Thumb data-testid="thumb" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const thumb = screen.getByTestId('thumb')
    const setPointerCapture = vi.fn<(...args: Array<any>) => any>()
    Object.defineProperty(thumb, 'setPointerCapture', {
      configurable: true,
      value: setPointerCapture,
    })

    fireEvent.pointerDown(thumb, { button: 2, clientY: 0, pointerId: 1 })
    expect(viewport.style.getPropertyValue('scroll-snap-type')).toBe('y mandatory')
    expect(setPointerCapture).not.toHaveBeenCalled()
  })

  it('adds data-scrolling per axis when scrolled and clears after SCROLL_TIMEOUT', () => {
    vi.useFakeTimers()

    render(() => (
      <ScrollArea.Root style={{ width: '200px', height: '200px' }}>
        <ScrollArea.Viewport data-testid="viewport" style={{ width: '100%', height: '100%' }}>
          <div style={{ width: '1000px', height: '1000px' }} />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted>
          <ScrollArea.Thumb data-testid="vertical" />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal" keepMounted>
          <ScrollArea.Thumb data-testid="horizontal" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    const verticalThumb = screen.getByTestId('vertical')
    const horizontalThumb = screen.getByTestId('horizontal')
    const viewport = screen.getByTestId('viewport')

    expect(verticalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)
    expect(horizontalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)

    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 10
    fireEvent.scroll(viewport)
    flush()
    expect(verticalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(true)
    expect(horizontalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(verticalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)

    fireEvent.pointerEnter(viewport)
    viewport.scrollLeft = 10
    fireEvent.scroll(viewport)
    flush()
    expect(horizontalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(true)

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(horizontalThumb.hasAttribute(ScrollAreaThumbDataAttributes.scrolling)).toBe(false)
  })

  it('supports string and function render props with functional class and style', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Scrollbar orientation="vertical" keepMounted>
          <ScrollArea.Thumb render="span" data-testid="tag-thumb" />
          <ScrollArea.Thumb
            class={(state) => `thumb-${state.orientation}`}
            style={(state) => ({ opacity: state.scrolling ? '1' : '0.6' })}
            render={(props, state) => (
              <div {...props} data-testid="fn-thumb" data-state-orient={state.orientation} />
            )}
          />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    ))

    expect(screen.getByTestId('tag-thumb').tagName).toBe('SPAN')

    const fnThumb = screen.getByTestId('fn-thumb')
    expect(fnThumb.className).toBe('thumb-vertical')
    expect(fnThumb.style.opacity).toBe('0.6')
    expect(fnThumb.getAttribute('data-state-orient')).toBe('vertical')
  })

  it('throws when rendered outside ScrollArea.Scrollbar or ScrollArea.Root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})

    expect(() => render(() => <ScrollArea.Thumb />)).toThrow(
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
