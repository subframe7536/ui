import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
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

  it('injects inline scrollbar-hiding style with CSPProvider nonce', () => {
    const { container } = render(() => (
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
  })

  it('omits inline style element when CSPProvider sets disableStyleElements', () => {
    const { container } = render(() => (
      <CSPProvider disableStyleElements>
        <ScrollArea.Root>
          <ScrollArea.Viewport />
        </ScrollArea.Root>
      </CSPProvider>
    ))

    expect(container.querySelector('style')).toBeNull()
  })

  it('toggles data-hovering on mouse pointer enter and leave', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">Content</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.hasAttribute('data-hovering')).toBe(false)

    fireEvent.pointerEnter(root, { pointerType: 'mouse' })
    flush()
    expect(root.getAttribute('data-hovering')).toBe('')

    fireEvent.pointerLeave(root, { pointerType: 'mouse' })
    flush()
    expect(root.hasAttribute('data-hovering')).toBe(false)
  })

  it('does not set data-hovering for touch pointer enter or move', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">Content</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    fireEvent.pointerEnter(root, { pointerType: 'touch' })
    fireEvent.pointerMove(root, { pointerType: 'touch' })
    flush()
    expect(root.hasAttribute('data-hovering')).toBe(false)
  })

  it('sets data-hovering on mouse pointerMove inside root', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport">Content</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    fireEvent.pointerMove(viewport, { pointerType: 'mouse' })
    flush()
    expect(root.hasAttribute('data-hovering')).toBe(true)
  })

  it('composes user pointer handlers with internal pointer tracking', () => {
    const onPointerEnter = vi.fn<(...args: Array<any>) => any>()
    const onPointerLeave = vi.fn<(...args: Array<any>) => any>()
    const onPointerMove = vi.fn<(...args: Array<any>) => any>()
    const onPointerDown = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <ScrollArea.Root
        data-testid="root"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
      >
        <ScrollArea.Viewport />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    fireEvent.pointerEnter(root, { pointerType: 'mouse' })
    fireEvent.pointerMove(root, { pointerType: 'mouse' })
    fireEvent.pointerDown(root, { pointerType: 'mouse' })
    fireEvent.pointerLeave(root, { pointerType: 'mouse' })

    expect(onPointerEnter).toHaveBeenCalledTimes(1)
    expect(onPointerMove).toHaveBeenCalledTimes(1)
    expect(onPointerDown).toHaveBeenCalledTimes(1)
    expect(onPointerLeave).toHaveBeenCalledTimes(1)
  })

  it('adds data-scrolling when viewport scrolls vertically and clears after SCROLL_TIMEOUT', () => {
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
  })

  it('adds data-scrolling when viewport scrolls horizontally and clears after SCROLL_TIMEOUT', () => {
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

    fireEvent.pointerEnter(viewport)
    viewport.scrollLeft = 25
    fireEvent.scroll(viewport)
    flush()
    expect(root.getAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe('')

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)
  })

  it('sets data-scrolling on touch modality scroll without prior pointerEnter', () => {
    vi.useFakeTimers()

    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 800,
    })

    fireEvent.pointerDown(root, { pointerType: 'touch' })
    viewport.scrollTop = 40
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(true)

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)
  })

  it('tracks overflow attributes at start, middle, and end scroll positions', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport" />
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

    viewport.scrollTop = 0
    viewport.scrollLeft = 0
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(true)

    viewport.scrollTop = 400
    viewport.scrollLeft = 400
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(false)
  })

  it('respects numeric overflowEdgeThreshold prop', async () => {
    const [threshold, setThreshold] = createSignal(0)

    render(() => (
      <ScrollArea.Root data-testid="root" overflowEdgeThreshold={threshold()}>
        <ScrollArea.Viewport data-testid="viewport" />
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

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(true)

    setThreshold(20)
    await flushMicrotasks()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)
  })

  it('respects per-edge object overflowEdgeThreshold prop', async () => {
    const [threshold, setThreshold] = createSignal<
      Partial<{ xStart: number; xEnd: number; yStart: number; yEnd: number }>
    >({ xStart: 5, yStart: 25, xEnd: 500, yEnd: 10 })

    render(() => (
      <ScrollArea.Root data-testid="root" overflowEdgeThreshold={threshold()}>
        <ScrollArea.Viewport data-testid="viewport" />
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

    viewport.scrollTop = 15
    viewport.scrollLeft = 15
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(true)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXEnd)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)

    setThreshold({ xStart: 20, yStart: 10 })
    await flushMicrotasks()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowXStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(true)
  })

  it('clamps negative overflowEdgeThreshold values to 0', () => {
    render(() => (
      <ScrollArea.Root data-testid="root" overflowEdgeThreshold={-50}>
        <ScrollArea.Viewport data-testid="viewport" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 600,
    })

    viewport.scrollTop = 0
    fireEvent.scroll(viewport)
    flush()

    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYStart)).toBe(false)
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.overflowYEnd)).toBe(true)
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

  it('keeps ScrollArea.Corner unmounted when only one axis overflows', () => {
    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport" />
        <ScrollArea.Corner data-testid="corner" />
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 600,
    })
    fireEvent.scroll(viewport)
    flush()

    expect(screen.queryByTestId('corner')).toBeNull()
  })

  it('supports string class and object style merged with base root styles', () => {
    render(() => (
      <ScrollArea.Root
        data-testid="root"
        class="custom-root"
        style={{ width: '300px', height: '250px' }}
      >
        <ScrollArea.Viewport />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.className).toBe('custom-root')
    expect(root.style.position).toBe('relative')
    expect(root.style.width).toBe('300px')
    expect(root.style.height).toBe('250px')
  })

  it('supports reactive function render prop and class/style functions', () => {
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

  it('exposes cornerHidden state accurately via class callback', () => {
    render(() => (
      <ScrollArea.Root
        data-testid="root"
        class={(state) => (state.cornerHidden ? 'corner-hidden' : 'corner-visible')}
      >
        <ScrollArea.Viewport data-testid="viewport" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    expect(root.className).toBe('corner-hidden')

    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 500,
      scrollHeight: 500,
    })
    fireEvent.scroll(viewport)
    flush()
    expect(root.className).toBe('corner-visible')
  })

  it('allows overriding role and forwarding custom HTML attributes', () => {
    render(() => (
      <ScrollArea.Root data-testid="root" role="region" aria-label="Scroll container">
        <ScrollArea.Viewport />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.getAttribute('role')).toBe('region')
    expect(root.getAttribute('aria-label')).toBe('Scroll container')
  })

  it('resets scrolling timeout when consecutive scroll events occur', () => {
    vi.useFakeTimers()

    render(() => (
      <ScrollArea.Root data-testid="root">
        <ScrollArea.Viewport data-testid="viewport" />
      </ScrollArea.Root>
    ))

    const root = screen.getByTestId('root')
    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 1000,
    })

    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 20
    fireEvent.scroll(viewport)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(true)

    vi.advanceTimersByTime(SCROLL_TIMEOUT - 50)
    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 40
    fireEvent.scroll(viewport)
    flush()

    vi.advanceTimersByTime(50)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(true)

    vi.advanceTimersByTime(SCROLL_TIMEOUT)
    flush()
    expect(root.hasAttribute(ScrollAreaRootDataAttributes.scrolling)).toBe(false)
  })

  it('deduplicates shared scrollbar style elements across multiple instances and transfers ownership on unmount', () => {
    const [showFirst, setShowFirst] = createSignal(true)

    const { container } = render(() => (
      <div>
        <Show when={showFirst()}>
          <ScrollArea.Root>
            <ScrollArea.Viewport>First</ScrollArea.Viewport>
          </ScrollArea.Root>
        </Show>
        <ScrollArea.Root>
          <ScrollArea.Viewport>Second</ScrollArea.Viewport>
        </ScrollArea.Root>
      </div>
    ))
    flush()

    expect(container.querySelectorAll('style')).toHaveLength(1)

    setShowFirst(false)
    flush()

    // Ownership transfers to the remaining ScrollArea instance.
    expect(container.querySelectorAll('style')).toHaveLength(1)
  })

  it('isolates style ownership between light DOM, ShadowRoot, secondary documents, and distinct CSP nonces', () => {
    const { container: lightContainer } = render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport>Light</ScrollArea.Viewport>
      </ScrollArea.Root>
    ))
    flush()

    const shadowHost = document.createElement('div')
    document.body.append(shadowHost)
    const shadowRoot = shadowHost.attachShadow({ mode: 'open' })
    const shadowMount = document.createElement('div')
    shadowRoot.append(shadowMount)

    render(
      () => (
        <div>
          <ScrollArea.Root>
            <ScrollArea.Viewport>Shadow 1</ScrollArea.Viewport>
          </ScrollArea.Root>
          <ScrollArea.Root>
            <ScrollArea.Viewport>Shadow 2</ScrollArea.Viewport>
          </ScrollArea.Root>
        </div>
      ),
      { container: shadowMount },
    )
    flush()

    const secondaryDoc = document.implementation.createHTMLDocument('scroll-secondary')
    const secondaryMount = secondaryDoc.createElement('div')
    secondaryDoc.body.append(secondaryMount)
    render(
      () => (
        <ScrollArea.Root>
          <ScrollArea.Viewport>Secondary</ScrollArea.Viewport>
        </ScrollArea.Root>
      ),
      { container: secondaryMount },
    )
    flush()

    const { container: nonceContainer } = render(() => (
      <CSPProvider nonce="custom-nonce">
        <ScrollArea.Root>
          <ScrollArea.Viewport>Nonced</ScrollArea.Viewport>
        </ScrollArea.Root>
      </CSPProvider>
    ))
    flush()

    expect(lightContainer.querySelectorAll('style')).toHaveLength(1)
    // Two instances inside the same ShadowRoot deduplicate to 1, independent of light DOM.
    expect(shadowRoot.querySelectorAll('style')).toHaveLength(1)
    expect(secondaryDoc.querySelectorAll('style')).toHaveLength(1)
    const noncedStyles = nonceContainer.querySelectorAll('style')
    expect(noncedStyles).toHaveLength(1)
    expect(noncedStyles[0]?.getAttribute('nonce')).toBe('custom-nonce')

    shadowHost.remove()
  })
})
