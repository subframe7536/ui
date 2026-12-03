import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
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

describe('Select.ScrollArrow', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('does not start auto-scrolling for a stationary mouse move and scrolls on pointer movement', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.ScrollUpArrow keepMounted data-testid="up-arrow" />
              <Select.List
                data-testid="list"
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 50 })
                }
              >
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
              </Select.List>
              <Select.ScrollDownArrow keepMounted data-testid="down-arrow" />
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const list = screen.getByTestId('list')
    const downArrow = screen.getByTestId('down-arrow')

    // First movement starts scrolling.
    fireEvent.mouseMove(downArrow, { clientX: 10, clientY: 10, movementX: 1, movementY: 0 })
    vi.advanceTimersByTime(45)
    expect(list.scrollTop).toBeGreaterThan(50)

    // Pointer leave stops auto-scrolling.
    const pausedAt = list.scrollTop
    fireEvent.pointerLeave(downArrow)
    vi.advanceTimersByTime(100)
    expect(list.scrollTop).toBe(pausedAt)
  })

  it('snaps a sub-pixel offset to the exact top edge and then stops scrolling', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.ScrollUpArrow keepMounted data-testid="up-arrow" />
              <Select.List
                data-testid="list"
                ref={(el) =>
                  mockScrollMetrics(el, { scrollHeight: 300, clientHeight: 100, scrollTop: 3.5 })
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
    fireEvent.mouseMove(upArrow, { clientX: 5, clientY: 5, movementX: 2, movementY: 0 })
    vi.advanceTimersByTime(45)
    flush()
    expect(list.scrollTop).toBe(0)
    expect(upArrow.hasAttribute('data-visible')).toBe(false)
  })

  it('scrolls the popup itself when no Select.List is rendered and hides when at edge', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup
              data-testid="popup"
              ref={(el) =>
                mockScrollMetrics(el, { scrollHeight: 200, clientHeight: 100, scrollTop: 0 })
              }
            >
              <Select.ScrollUpArrow data-testid="up-arrow" />
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.ScrollDownArrow data-testid="down-arrow" />
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const popup = screen.getByTestId('popup')
    // At scrollTop = 0, up arrow is hidden and down arrow is visible.
    expect(screen.queryByTestId('up-arrow')).toBeNull()
    const downArrow = screen.getByTestId('down-arrow')
    expect(downArrow).toBeTruthy()

    fireEvent.mouseMove(downArrow, { clientX: 10, clientY: 10, movementX: 1, movementY: 0 })
    vi.advanceTimersByTime(45)
    expect(popup.scrollTop).toBeGreaterThan(0)
  })

  it('ignores pointer interaction when the arrow has no scrollable container', () => {
    vi.useFakeTimers()

    render(() => (
      <Select.Root defaultOpen>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.ScrollDownArrow keepMounted data-testid="down-arrow" />
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const downArrow = screen.getByTestId('down-arrow')
    expect(downArrow.hasAttribute('data-visible')).toBe(false)
    fireEvent.mouseMove(downArrow, { clientX: 10, clientY: 10, movementX: 1, movementY: 0 })
    vi.advanceTimersByTime(100)
    expect(downArrow.hasAttribute('data-visible')).toBe(false)
  })
})
