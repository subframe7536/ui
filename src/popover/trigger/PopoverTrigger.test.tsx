import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Popover } from '../index'

afterEach(() => {
  vi.useRealTimers()
})

describe('popover.Trigger', () => {
  it('throws when rendered outside Popover.Root without a handle', () => {
    expect(() => render(() => <Popover.Trigger>Orphan</Popover.Trigger>)).toThrow(
      /Popover\.Trigger/,
    )
  })

  it('supports disabled and non-native button rendering with keyboard activation', () => {
    render(() => (
      <Popover.Root>
        <Popover.Trigger render="div" nativeButton={false}>
          Custom Trigger
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Opened by div</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Custom Trigger' })
    expect(trigger.tagName).toBe('DIV')
    expect(trigger.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(trigger, { key: ' ' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('ignores interaction when disabled and sets data-disabled', () => {
    render(() => (
      <Popover.Root>
        <Popover.Trigger disabled>Disabled Trigger</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Should not open</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Disabled Trigger' }) as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
    expect(trigger.hasAttribute('data-disabled')).toBe(true)

    fireEvent.click(trigger)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('respects event.preventBaseUIHandler() on onClick', () => {
    render(() => (
      <Popover.Root>
        <Popover.Trigger
          onClick={(e) => {
            e.preventBaseUIHandler()
          }}
        >
          Blocked
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Never opens</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Blocked' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens and closes on hover with delay, closeDelay, and safe-polygon corridor', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Popover.Root onOpenChange={onOpenChange}>
        <Popover.Trigger openOnHover delay={100} closeDelay={50}>
          Hover Me
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner side="bottom">
            <Popover.Popup>Hover Content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Hover Me' })
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 100,
      right: 200,
      bottom: 130,
      width: 100,
      height: 30,
      x: 100,
      y: 100,
      toJSON: () => ({}),
    })

    fireEvent.mouseEnter(trigger)
    expect(screen.queryByRole('dialog')).toBeNull()

    vi.advanceTimersByTime(100)
    flush()
    const popup = screen.getByRole('dialog')
    expect(popup).toBeTruthy()
    expect(onOpenChange.mock.calls[0]?.[1].reason).toBe(REASONS.triggerHover)

    vi.spyOn(popup, 'getBoundingClientRect').mockReturnValue({
      left: 80,
      top: 150,
      right: 220,
      bottom: 250,
      width: 140,
      height: 100,
      x: 80,
      y: 150,
      toJSON: () => ({}),
    })

    // Leave trigger downward toward popup (inside safe polygon corridor)
    fireEvent.mouseLeave(trigger, { clientX: 150, clientY: 131 })
    fireEvent.mouseMove(document, { clientX: 150, clientY: 140 })
    vi.advanceTimersByTime(100)
    flush()
    expect(screen.getByRole('dialog')).toBeTruthy()

    // Move mouse far outside safe polygon -> closes after closeDelay
    fireEvent.mouseMove(document, { clientX: 500, clientY: 500 })
    expect(screen.getByRole('dialog')).toBeTruthy()
    vi.advanceTimersByTime(50)
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('sticks open when clicked after opening on hover', () => {
    vi.useFakeTimers()

    render(() => (
      <Popover.Root>
        <Popover.Trigger openOnHover delay={0} closeDelay={0}>
          Hover then Click
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Sticky Hover</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Hover then Click' })
    fireEvent.mouseEnter(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    // Click while hovered -> sticks open
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    // Leaving trigger does not close a click-stuck popover
    fireEvent.mouseLeave(trigger, { clientX: 500, clientY: 500 })
    fireEvent.mouseMove(document, { clientX: 500, clientY: 500 })
    vi.advanceTimersByTime(100)
    flush()
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('supports functional class, style, ref, and render prop', () => {
    let capturedRef: HTMLElement | undefined

    render(() => (
      <Popover.Root>
        <Popover.Trigger
          ref={(el) => {
            capturedRef = el
          }}
          class={(state) => (state.open ? 'is-open' : 'is-closed')}
          style={(state) => ({ opacity: state.open ? '1' : '0.5' })}
          render={(props, state) => (
            <button {...props} data-custom-open={String(state.open)}>
              Render Trigger
            </button>
          )}
        />
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>Body</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Render Trigger' })
    expect(capturedRef).toBe(trigger)
    expect(trigger.classList.contains('is-closed')).toBe(true)
    expect(trigger.style.opacity).toBe('0.5')
    expect(trigger.getAttribute('data-custom-open')).toBe('false')

    fireEvent.click(trigger)
    expect(trigger.classList.contains('is-open')).toBe(true)
    expect(trigger.style.opacity).toBe('1')
  })
})
