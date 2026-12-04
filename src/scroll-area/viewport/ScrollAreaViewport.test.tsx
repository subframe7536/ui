import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import {
  ScrollArea,
  ScrollAreaContentDataAttributes,
  ScrollAreaViewportCssVars,
  ScrollAreaViewportDataAttributes,
} from '../index'

function mockScrollMetrics(
  el: HTMLElement,
  metrics: {
    clientWidth?: number
    clientHeight?: number
    scrollWidth?: number
    scrollHeight?: number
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

describe('<ScrollArea.Viewport />', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders without role="presentation", applies disable-scrollbar class, and manages tabindex', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport" class="custom-vp" />
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.tagName).toBe('DIV')
    expect(viewport.hasAttribute('role')).toBe(false)
    expect(viewport.classList.contains('base-ui-disable-scrollbar')).toBe(true)
    expect(viewport.classList.contains('custom-vp')).toBe(true)
    expect(viewport.style.overflow).toBe('scroll')
    expect(viewport.getAttribute('tabindex')).toBe('-1')

    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 200,
      scrollHeight: 600,
    })
    fireEvent.scroll(viewport)
    flush()

    expect(viewport.getAttribute('tabindex')).toBe('0')
  })

  it('allows overriding tabindex via props', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport tabindex={0} data-testid="viewport" />
      </ScrollArea.Root>
    ))

    expect(screen.getByTestId('viewport').getAttribute('tabindex')).toBe('0')
  })

  it('updates overflow CSS variables and data attributes on scroll and ResizeObserver', () => {
    const observers = new Set<{ callback: ResizeObserverCallback; instance: ResizeObserver }>()
    const originalRO = window.ResizeObserver

    /* oxlint-disable class-methods-use-this -- mock observer ignores instance state */
    class MockResizeObserver implements ResizeObserver {
      callback: ResizeObserverCallback
      constructor(callback: ResizeObserverCallback) {
        this.callback = callback
      }
      observe(): void {
        observers.add({ callback: this.callback, instance: this })
      }
      unobserve = (): void => {}
      disconnect(): void {
        for (const entry of observers) {
          if (entry.instance === this) {
            observers.delete(entry)
          }
        }
      }
      takeRecords = (): Array<ResizeObserverEntry> => []
    }
    /* oxlint-enable class-methods-use-this */

    window.ResizeObserver = MockResizeObserver

    try {
      render(() => (
        <ScrollArea.Root>
          <ScrollArea.Viewport data-testid="viewport">
            <ScrollArea.Content data-testid="content">Body</ScrollArea.Content>
          </ScrollArea.Viewport>
        </ScrollArea.Root>
      ))

      const viewport = screen.getByTestId('viewport')
      const content = screen.getByTestId('content')

      expect(content.getAttribute('role')).toBe('presentation')
      expect(content.classList.contains('base-ui-scroll-area-content')).toBe(true)
      expect(content.style.minWidth).toBe('100%')
      expect(content.style.display).toBe('table')

      mockScrollMetrics(viewport, {
        clientWidth: 200,
        clientHeight: 200,
        scrollWidth: 500,
        scrollHeight: 800,
      })

      viewport.scrollTop = 100
      viewport.scrollLeft = 50
      for (const entry of observers) {
        entry.callback([], entry.instance)
      }
      flush()

      expect(
        viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowXStart),
      ).toBe('50px')
      expect(
        viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowXEnd),
      ).toBe('250px')
      expect(
        viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowYStart),
      ).toBe('100px')
      expect(
        viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowYEnd),
      ).toBe('500px')

      expect(viewport.hasAttribute(ScrollAreaViewportDataAttributes.hasOverflowX)).toBe(true)
      expect(viewport.hasAttribute(ScrollAreaViewportDataAttributes.hasOverflowY)).toBe(true)
      expect(content.hasAttribute(ScrollAreaContentDataAttributes.hasOverflowX)).toBe(true)
      expect(content.hasAttribute(ScrollAreaContentDataAttributes.overflowYStart)).toBe(true)
    } finally {
      window.ResizeObserver = originalRO
    }
  })

  it('computes horizontal overflow edges correctly in RTL via DirectionProvider', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <ScrollArea.Root>
          <ScrollArea.Viewport data-testid="viewport" />
        </ScrollArea.Root>
      </DirectionProvider>
    ))

    const viewport = screen.getByTestId('viewport')
    mockScrollMetrics(viewport, {
      clientWidth: 200,
      clientHeight: 200,
      scrollWidth: 500,
      scrollHeight: 200,
    })

    // In RTL, scrolling toward the inline end uses negative scrollLeft (0 to -300)
    viewport.scrollLeft = -80
    fireEvent.scroll(viewport)
    flush()

    expect(
      viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowXStart),
    ).toBe('80px')
    expect(viewport.style.getPropertyValue(ScrollAreaViewportCssVars.scrollAreaOverflowXEnd)).toBe(
      '220px',
    )
    expect(viewport.hasAttribute(ScrollAreaViewportDataAttributes.overflowXStart)).toBe(true)
    expect(viewport.hasAttribute(ScrollAreaViewportDataAttributes.overflowXEnd)).toBe(true)
  })

  it('handles user onScroll callback unmounting the viewport without throwing', () => {
    const [mounted, setMounted] = createSignal(true)

    render(() => (
      <ScrollArea.Root>
        <Show when={mounted()}>
          <ScrollArea.Viewport
            data-testid="viewport"
            onScroll={() => {
              setMounted(false)
              flush()
            }}
          />
        </Show>
      </ScrollArea.Root>
    ))

    expect(() => fireEvent.scroll(screen.getByTestId('viewport'))).not.toThrow()
    expect(screen.queryByTestId('viewport')).toBeNull()
  })

  it('throws when Viewport or Content is rendered outside its required context', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => render(() => <ScrollArea.Viewport />)).toThrow(
      /useScrollAreaRootContext must be used/,
    )
    expect(() =>
      render(() => (
        <ScrollArea.Root>
          <ScrollArea.Content />
        </ScrollArea.Root>
      )),
    ).toThrow(/useScrollAreaViewportContext must be used/)
  })
})
