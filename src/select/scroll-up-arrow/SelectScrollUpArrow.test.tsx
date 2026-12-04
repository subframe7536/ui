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

describe('<Select.ScrollUpArrow />', () => {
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
              <Select.ScrollUpArrow
                keepMounted
                data-testid="up-arrow"
                ref={(el) => {
                  arrowRef = el
                }}
              >
                ▲
              </Select.ScrollUpArrow>
              <Select.List
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 80 })
                }
              >
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const arrow = screen.getByTestId('up-arrow')
    expect(arrow).toBeInstanceOf(HTMLDivElement)
    expect(arrowRef).toBe(arrow)
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-direction')).toBe('up')
    expect(arrow.hasAttribute('data-visible')).toBe(true)
    expect(arrow.hasAttribute('data-side')).toBe(true)
    expect(arrow.hasAttribute('data-align')).toBe(true)
  })

  it('scrolls the list upward on pointer movement and supports functional class/style and render prop', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.ScrollUpArrow
                keepMounted
                data-testid="up-arrow"
                class={(state) => (state.direction === 'up' ? 'arrow-up-cls' : '')}
                style={(state) => ({ opacity: state.visible ? '1' : '0' })}
                render={(props, state) => (
                  <span {...props} data-custom-dir={state.direction}>
                    Up
                  </span>
                )}
              />
              <Select.List
                data-testid="list"
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 60 })
                }
              >
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const list = screen.getByTestId('list')
    const upArrow = screen.getByTestId('up-arrow')

    expect(upArrow.tagName).toBe('SPAN')
    expect(upArrow.getAttribute('data-custom-dir')).toBe('up')
    expect(upArrow.classList.contains('arrow-up-cls')).toBe(true)

    fireEvent.mouseMove(upArrow, { clientX: 10, clientY: 10, movementX: 1, movementY: 0 })
    vi.advanceTimersByTime(45)
    expect(list.scrollTop).toBeLessThan(60)

    const pausedAt = list.scrollTop
    fireEvent.pointerLeave(upArrow)
    vi.advanceTimersByTime(100)
    expect(list.scrollTop).toBe(pausedAt)
  })
})
