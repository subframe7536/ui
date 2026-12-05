import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ContextMenu } from '../index'

afterEach(() => {
  vi.useRealTimers()
})

describe('<ContextMenu.Trigger />', () => {
  it('throws when rendered outside ContextMenu.Root', () => {
    expect(() => render(() => <ContextMenu.Trigger>Orphan</ContextMenu.Trigger>)).toThrow(
      /ContextMenu/,
    )
  })

  it('opens menu on right click (contextmenu event)', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Trigger'), { clientX: 50, clientY: 60 })
    expect(screen.getByRole('menu')).toBeTruthy()
  })

  it('applies data-popup-open and data-pressed while open and supports function class/render', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger
          class={(state) => (state.open ? 'ctx-open' : 'ctx-closed')}
          render={(props) => <section {...props} data-testid="ctx-trigger" />}
        >
          Trigger Area
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Inspect</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByTestId('ctx-trigger')
    expect(trigger.tagName).toBe('SECTION')
    expect(trigger.classList.contains('ctx-closed')).toBe(true)
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)

    fireEvent.contextMenu(trigger)
    expect(trigger.classList.contains('ctx-open')).toBe(true)
    expect(trigger.getAttribute('data-popup-open')).toBe('')
    expect(trigger.getAttribute('data-pressed')).toBe('')
  })

  it('calls onOpenChange when menu is opened via right click', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <ContextMenu.Root onOpenChange={onOpenChange}>
        <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Trigger'))
    expect(onOpenChange).toHaveBeenCalledTimes(1)
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
  })

  it('prevents default browser contextmenu when enabled', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
    screen.getByText('Trigger').dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
  })

  it('supports string tag render prop', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger render="article" data-testid="trigger">
          Article
        </ContextMenu.Trigger>
      </ContextMenu.Root>
    ))

    expect(screen.getByTestId('trigger').tagName).toBe('ARTICLE')
  })

  it('supports style callback receiving state', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger
          data-testid="trigger"
          style={(state) => ({ opacity: state.open ? '0.5' : '1' })}
        >
          Styled
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByTestId('trigger')
    expect(trigger.style.opacity).toBe('1')
    fireEvent.contextMenu(trigger)
    expect(trigger.style.opacity).toBe('0.5')
  })

  it('forwards custom onContextMenu handler', () => {
    const onContextMenu = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger onContextMenu={onContextMenu}>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByText('Trigger'))
    expect(onContextMenu).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('menu')).toBeTruthy()
  })

  it('cleans up cleanly when unmounted while open', () => {
    const [mounted, setMounted] = createSignal(true)
    render(() => (
      <Show when={mounted()}>
        <ContextMenu.Root>
          <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      </Show>
    ))

    fireEvent.contextMenu(screen.getByText('Trigger'))
    expect(screen.getByRole('menu')).toBeTruthy()

    setMounted(false)
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('removes data-popup-open and data-pressed after menu closes', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger data-testid="trigger">Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByTestId('trigger')
    fireEvent.contextMenu(trigger)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
    expect(trigger.hasAttribute('data-pressed')).toBe(false)
  })

  it('keeps menu open when right-clicking again at a new coordinate', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    const trigger = screen.getByText('Trigger')
    fireEvent.contextMenu(trigger, { clientX: 10, clientY: 10 })
    expect(screen.getByRole('menu')).toBeTruthy()

    fireEvent.contextMenu(trigger, { clientX: 80, clientY: 90 })
    expect(screen.getByRole('menu', { hidden: true })).toBeTruthy()
  })

  it('renders Backdrop when open', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger>Trigger</ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Backdrop data-testid="backdrop" />
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    expect(screen.queryByTestId('backdrop')).toBeNull()
    fireEvent.contextMenu(screen.getByText('Trigger'))
    expect(screen.getByTestId('backdrop')).toBeTruthy()
  })

  it('handles nested context menus independently', () => {
    render(() => (
      <ContextMenu.Root>
        <ContextMenu.Trigger data-testid="outer">
          Outer
          <ContextMenu.Root>
            <ContextMenu.Trigger data-testid="inner">Inner</ContextMenu.Trigger>
            <ContextMenu.Portal>
              <ContextMenu.Positioner>
                <ContextMenu.Popup>
                  <ContextMenu.Item>Inner Item</ContextMenu.Item>
                </ContextMenu.Popup>
              </ContextMenu.Positioner>
            </ContextMenu.Portal>
          </ContextMenu.Root>
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup>
              <ContextMenu.Item>Outer Item</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    ))

    fireEvent.contextMenu(screen.getByTestId('inner'))
    expect(screen.getByRole('menuitem', { name: 'Inner Item' })).toBeTruthy()
  })

  describe('prop: disabled', () => {
    it('does not open on right-click when disabled', () => {
      render(() => (
        <ContextMenu.Root disabled>
          <ContextMenu.Trigger>Disabled</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      fireEvent.contextMenu(screen.getByText('Disabled'))
      expect(screen.queryByRole('menu')).toBeNull()
    })

    it('does not block the native context menu when disabled', () => {
      render(() => (
        <ContextMenu.Root disabled>
          <ContextMenu.Trigger>Disabled</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true })
      screen.getByText('Disabled').dispatchEvent(event)
      expect(event.defaultPrevented).toBe(false)
    })

    it('does not open on long press when disabled', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root disabled>
          <ContextMenu.Trigger>Disabled Touch</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Item</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      fireEvent.touchStart(screen.getByText('Disabled Touch'), {
        touches: [{ clientX: 20, clientY: 20 }],
      })
      vi.advanceTimersByTime(600)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()
    })
  })

  describe('touch long press', () => {
    it('opens menu on long press after 500ms', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      vi.advanceTimersByTime(499)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.getByRole('menu')).toBeTruthy()
    })

    it('cancels long press when touch moves beyond threshold', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      fireEvent.touchMove(trigger, { touches: [{ clientX: 80, clientY: 120 }] })
      vi.advanceTimersByTime(600)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()
    })

    it('keeps a pending long press when touch movement stays within threshold', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      fireEvent.touchMove(trigger, { touches: [{ clientX: 42, clientY: 62 }] })
      vi.advanceTimersByTime(500)
      flush()
      expect(screen.getByRole('menu')).toBeTruthy()
    })

    it('cancels a pending long press when touch ends early', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      vi.advanceTimersByTime(250)
      fireEvent.touchEnd(trigger)
      vi.advanceTimersByTime(400)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()
    })

    it('cancels a pending long press on touchcancel', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] })
      fireEvent.touchCancel(trigger)
      vi.advanceTimersByTime(600)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()
    })

    it('cancels a pending long press when gesture becomes multi-touch', () => {
      vi.useFakeTimers()
      render(() => (
        <ContextMenu.Root>
          <ContextMenu.Trigger>Touch Area</ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item>Share</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))

      const trigger = screen.getByText('Touch Area')
      fireEvent.touchStart(trigger, {
        touches: [
          { clientX: 40, clientY: 60 },
          { clientX: 80, clientY: 90 },
        ],
      })
      vi.advanceTimersByTime(600)
      flush()
      expect(screen.queryByRole('menu')).toBeNull()
    })
  })
})
