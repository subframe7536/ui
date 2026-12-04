import { fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Select } from '../index'

function mockScrollMetrics(
  el: HTMLElement,
  metrics: { scrollHeight: number; clientHeight: number; scrollTop: number },
) {
  let currentScrollTop = metrics.scrollTop
  Object.defineProperty(el, 'scrollHeight', { configurable: true, get: () => metrics.scrollHeight })
  Object.defineProperty(el, 'clientHeight', { configurable: true, get: () => metrics.clientHeight })
  Object.defineProperty(el, 'scrollTop', {
    configurable: true,
    get: () => currentScrollTop,
    set: (v: number) => {
      currentScrollTop = v
    },
  })
}

describe('<Select.ScrollDownArrow />', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders a div with keepMounted, aria-hidden, direction/side/align attributes, and ref', () => {
    let arrowRef: HTMLDivElement | undefined

    render(() => (
      <Select.Root open>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 0 })
                }
              >
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
              <Select.ScrollDownArrow
                keepMounted
                data-testid="down-arrow"
                ref={(el) => {
                  arrowRef = el
                }}
              >
                ▼
              </Select.ScrollDownArrow>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const arrow = screen.getByTestId('down-arrow')
    expect(arrow).toBeInstanceOf(HTMLDivElement)
    expect(arrowRef).toBe(arrow)
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-direction')).toBe('down')
    expect(arrow.hasAttribute('data-visible')).toBe(true)
    expect(arrow.hasAttribute('data-side')).toBe(true)
    expect(arrow.hasAttribute('data-align')).toBe(true)
  })

  it('scrolls the list downward on pointer movement and supports functional class/style and render prop', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List
                data-testid="list"
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 0 })
                }
              >
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
              <Select.ScrollDownArrow
                keepMounted
                data-testid="down-arrow"
                class={(state) => (state.direction === 'down' ? 'arrow-down-cls' : '')}
                style={(state) => ({ opacity: state.visible ? '1' : '0' })}
                render={(props, state) => (
                  <span {...props} data-custom-dir={state.direction}>
                    Down
                  </span>
                )}
              />
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const list = screen.getByTestId('list')
    const downArrow = screen.getByTestId('down-arrow')

    expect(downArrow.tagName).toBe('SPAN')
    expect(downArrow.getAttribute('data-custom-dir')).toBe('down')
    expect(downArrow.classList.contains('arrow-down-cls')).toBe(true)

    fireEvent.mouseMove(downArrow, { clientX: 10, clientY: 10, movementX: 1, movementY: 0 })
    vi.advanceTimersByTime(45)
    expect(list.scrollTop).toBeGreaterThan(0)

    const pausedAt = list.scrollTop
    fireEvent.pointerLeave(downArrow)
    vi.advanceTimersByTime(100)
    expect(list.scrollTop).toBe(pausedAt)
  })
})
