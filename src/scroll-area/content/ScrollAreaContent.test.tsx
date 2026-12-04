import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SCROLL_AREA_CONTENT_CLASS_NAME } from '../constants'
import { ScrollArea, ScrollAreaContentDataAttributes } from '../index'

function mockMetrics(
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

describe('<ScrollArea.Content />', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders a div with role="presentation", default content class, table layout styles, and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport>
          <ScrollArea.Content
            data-testid="content"
            ref={(el) => {
              capturedRef = el
            }}
          >
            Body
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const content = screen.getByTestId('content')
    expect(content.tagName).toBe('DIV')
    expect(capturedRef).toBe(content)
    expect(content.getAttribute('role')).toBe('presentation')
    expect(content.classList.contains(SCROLL_AREA_CONTENT_CLASS_NAME)).toBe(true)
    expect(content.style.minWidth).toBe('100%')
    expect(content.style.display).toBe('table')
  })

  it('reflects overflow and scrolling data attributes from ScrollArea.Root', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport">
          <ScrollArea.Content data-testid="content">
            <div />
          </ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    const content = screen.getByTestId('content')

    mockMetrics(viewport, {
      clientWidth: 100,
      clientHeight: 100,
      scrollWidth: 400,
      scrollHeight: 500,
    })

    fireEvent.pointerEnter(viewport)
    viewport.scrollTop = 40
    fireEvent.scroll(viewport)
    flush()

    expect(content.hasAttribute(ScrollAreaContentDataAttributes.scrolling)).toBe(true)
    expect(content.hasAttribute(ScrollAreaContentDataAttributes.hasOverflowX)).toBe(true)
    expect(content.hasAttribute(ScrollAreaContentDataAttributes.hasOverflowY)).toBe(true)
    expect(content.hasAttribute(ScrollAreaContentDataAttributes.overflowYStart)).toBe(true)
    expect(content.hasAttribute(ScrollAreaContentDataAttributes.overflowYEnd)).toBe(true)
  })

  it('merges custom class/style and supports string and function render props', () => {
    render(() => (
      <ScrollArea.Root>
        <ScrollArea.Viewport>
          <ScrollArea.Content render="section" data-testid="tag-content" class="extra-cls" />
          <ScrollArea.Content
            class={(state) => (state.scrolling ? 'is-scrolling' : 'idle')}
            style={() => ({ padding: '4px' })}
            render={(props) => <article {...props} data-testid="fn-content" />}
          />
        </ScrollArea.Viewport>
      </ScrollArea.Root>
    ))

    const tagContent = screen.getByTestId('tag-content')
    expect(tagContent.tagName).toBe('SECTION')
    expect(tagContent.classList.contains(SCROLL_AREA_CONTENT_CLASS_NAME)).toBe(true)
    expect(tagContent.classList.contains('extra-cls')).toBe(true)

    const fnContent = screen.getByTestId('fn-content')
    expect(fnContent.tagName).toBe('ARTICLE')
    expect(fnContent.classList.contains(SCROLL_AREA_CONTENT_CLASS_NAME)).toBe(true)
    expect(fnContent.classList.contains('idle')).toBe(true)
    expect(fnContent.style.padding).toBe('4px')
    expect(fnContent.style.display).toBe('table')
  })

  it('throws when rendered outside ScrollArea.Viewport or ScrollArea.Root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})

    expect(() => render(() => <ScrollArea.Content />)).toThrow(
      /useScrollAreaViewportContext must be used/,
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
