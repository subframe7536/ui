import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { CSPProvider } from '../../csp-provider'
import { SCROLL_TIMEOUT } from '../constants'
import { ScrollArea, ScrollAreaRootCssVars, ScrollAreaRootDataAttributes } from '../index'

function mockScrollMetrics(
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

async function flushMicrotasks(): Promise<void> {
  await Promise.resolve()
  await Promise.resolve()
  flush()
}

describe('<ScrollArea.Root />', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('renders a div with presentation role, forwards ref, and sets corner CSS variables', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <ScrollArea.Root
        data-testid="root"
        ref={(el) => {
          capturedRef = el
        }}
      >
        <ScrollArea.Viewport data-testid="viewport">Content</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.tagName).toBe('DIV')
    expect(root.getAttribute('role')).toBe('presentation')
    expect(capturedRef).toBe(root)
    expect(root.style.position).toBe('relative')
    expect(root.style.getPropertyValue(ScrollAreaRootCssVars.scrollAreaCornerWidth)).toBe('0px')
    expect(root.style.getPropertyValue(ScrollAreaRootCssVars.scrollAreaCornerHeight)).toBe('0px')
  })

  it('injects inline scrollbar-hiding style and respects CSPProvider nonce and disableStyleElements', () => {
    const { container, unmount } = render(() => (
      <CSPProvider nonce="test-nonce-123">
        <ScrollArea.Root>
          <ScrollArea.Viewport />
        </ScrollArea.Root>
      </CSPProvider>
    ))

    const styleEl = container.querySelector('style')
    expect(styleEl).not.toBeNull()
    expect(styleEl?.getAttribute('nonce')).toBe('test-nonce-123')
    expect(styleEl?.textContent).toContain('.base-ui-disable-scrollbar{scrollbar-width:none}')
    expect(styleEl?.textContent).toContain(
      '@supports not (scrollbar-width:none){.base-ui-disable-scrollbar::-webkit-scrollbar{display:none}}',
    )
    unmount()

    const { container: disabledContainer } = render(() => (
      <CSPProvider disableStyleElements>
        <ScrollArea.Root>
          <ScrollArea.Viewport />
        </ScrollArea.Root>
      </CSPProvider>
    ))

    expect(disabledContainer.querySelector('style')).toBeNull()
  })

  it('toggles data-hovering on non-touch pointer enter and leave', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">Content</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.hovering)).toBe(false)

    fireEvent.pointerEnter(root, { pointerType: 'mouse' })
    flush()
    expect(root.getAttribute(ScrollAreaRootDataAttributes.hovering)).toBe('')

    fireEvent.pointerLeave(root, { pointerType: 'mouse' })
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.hovering)).toBe(false)

    fireEvent.pointerEnter(root, { pointerType: 'touch' })
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.hovering)).toBe(false)
  })

  it('adds data-scrolling when viewport scrolls and clears after SCROLL_TIMEOUT', () => {
    vi.useFakeTimers()

    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">
          <div style={{ width: '1000px', height: '1000px' }} />
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 1000,
      scrollHeight: 1000,
    })

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)

    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 20
    fireEvent.scroll(viewport)
    flush()

    expect(root.getAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe('')

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)

    fireEvent.pointerEnter(viewport)
    viewport.scrollLeft = 15
    fireEvent.scroll(viewport)
    flush()
    expect(root.getAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe('')

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)
  })

  it('tracks overflow attributes and respects overflowEdgeThreshold (number and object)', async () => {
    const [threshold, setThreshold] = createSignal<
      number | Partial<{ xStart: number; xEnd: number; yStart: number; yEnd: number }>
    >(0)

    render(() => (
      <ScrollArea.Root data-testid="root" overflowEdgeThreshold={threshold()}>
        <ScrollArea.Viewport data-testid="viewport">
          <div />
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 600,
      scrollHeight: 600,
    })

    viewport.scrollTop = 10
    viewport.scrollLeft = 10
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.hasOverflowX)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.hasOverflowY)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)

    setThreshold(20)
    await flushMicrotasks()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)

    setThreshold({ xStart: 5, yStart: 25 })
    await flushMicrotasks()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
  })

  it('renders ScrollArea.Corner when both axes overflow and measures corner size into root CSS vars', async () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">
          <div />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="vertical" data-testid="scrollbar-y" keepMounted>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar orientation="horizontal" data-testid="scrollbar-x" keepMounted>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner data-testid="corner" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    const scrollbarY = screen.getByTestId('scrollbar-y')
    const scrollbarX = screen.getByTestId('scrollbar-x')

    expect(screen.queryByTestId('corner')).toBeNull()

    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 600,
      scrollHeight: 600,
    })
    mockScrollMetrics(scrollbarY, { offsetWidth: 12, offsetHeight: 200 })
    mockScrollMetrics(scrollbarX, { offsetWidth: 200, offsetHeight: 14 })

    fireEvent.scroll(viewport)
    await flushMicrotasks()

    const corner = screen.getByTestId('corner')
    expect(corner.getAttribute('aria-hidden')).toBe('true')
    expect(root.style.getPropertyValue(ScrollAreaRootCssVars.scrollAreaCornerWidth)).toBe('12px')
    expect(root.style.getPropertyValue(ScrollAreaRootCssVars.scrollAreaCornerHeight)).toBe('14px')
    expect(corner.style.width).toBe('12px')
    expect(corner.style.height).toBe('14px')
  })

  it('supports reactive render prop and class/style functions', () => {
    render(() => (
      <ScrollArea.Root
        class={(state) => (state.hasOverflowY ? 'has-y' : 'no-y')}
        style={(state) => ({ opacity: state.hasOverflowY ? '1' : '0.5' })}
        render={(props, state) => (
          <section {...props} data-testid="custom-root" data-y={String(state.hasOverflowY)} />
        )}
      >
        <ScrollArea.Viewport data-testid="viewport" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('custom-root')
    const viewport = screen.getByTestId('viewport')

    expect(root.tagName).toBe('SECTION')
    expect(root.className).toBe('no-y')
    expect(root.style.opacity).toBe('0.5')
    expect(root.getAttribute('data-y')).toBe('false')

    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 500,
    })
    fireEvent.scroll(viewport)
    flush()

    expect(root.className).toBe('has-y')
    expect(root.style.opacity).toBe('1')
    expect(root.getAttribute('data-y')).toBe('true')
  })
})
