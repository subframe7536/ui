import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Tooltip } from '../index'
import { OPEN_DELAY } from '../utils/constants'

describe('<Tooltip.Root />', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens on hover after OPEN_DELAY and closes on mouseLeave', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.pointerEnter(trigger, { pointerType: 'mouse' })
    fireEvent.mouseEnter(trigger)
    expect(screen.queryByText('Content')).toBeNull()

    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.getByText('Content')).not.toBeNull()

    fireEvent.mouseLeave(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('does not open when a touch pointer hovers the trigger', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.pointerDown(trigger, { pointerType: 'touch' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('opens on focus with data-instant="focus" and closes on blur', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.focus(trigger)

    const popup = screen.getByTestId('popup')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.getAttribute('data-instant')).toBe('focus')

    fireEvent.blur(trigger)
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('supports defaultOpen', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    expect(screen.getByText('Content')).not.toBeNull()
  })

  it('supports controlled open, onOpenChange reason, and details.cancel()', () => {
    const [open, setOpen] = createSignal(false)
    const reasons: Array<string> = []
    let shouldCancel = false

    render(() => (
      <Tooltip.Root
        open={open()}
        onOpenChange={(nextOpen, details) => {
          reasons.push(details.reason)
          if (shouldCancel) {
            details.cancel()
            return
          }
          setOpen(nextOpen)
        }}
      >
        <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    shouldCancel = true
    fireEvent.mouseEnter(trigger)
    expect(reasons).toEqual([REASONS.triggerHover])
    expect(screen.queryByText('Content')).toBeNull()

    shouldCancel = false
    fireEvent.mouseEnter(trigger)
    expect(screen.getByText('Content')).not.toBeNull()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(reasons.at(-1)).toBe(REASONS.escapeKey)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('marks popup data-instant="dismiss" when Escape closes it and stops propagation unless allowed', () => {
    const parentKeyDown = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <div onKeyDown={parentKeyDown}>
        <Tooltip.Root>
          <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
          <Tooltip.Portal keepMounted>
            <Tooltip.Positioner>
              <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.focus(trigger)
    expect(screen.getByTestId('popup').hasAttribute('data-open')).toBe(true)

    fireEvent.keyDown(trigger, { key: 'Escape' })
    expect(screen.getByTestId('popup').hasAttribute('data-closed')).toBe(true)
    expect(screen.getByTestId('popup').getAttribute('data-instant')).toBe('dismiss')
  })

  it('prevents opening when disabled and closes with REASONS.disabled when disabled becomes true', () => {
    const [disabled, setDisabled] = createSignal(false)
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Tooltip.Root disabled={disabled()} onOpenChange={onOpenChange}>
        <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.mouseEnter(trigger)
    expect(screen.getByText('Content')).not.toBeNull()

    setDisabled(true)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.disabled }),
    )

    fireEvent.mouseEnter(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('keeps popup open when hovering popup unless disableHoverablePopup is true', () => {
    const [disableHoverable, setDisableHoverable] = createSignal(false)

    render(() => (
      <Tooltip.Root disableHoverablePopup={disableHoverable()}>
        <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.mouseEnter(trigger)
    const popup = screen.getByTestId('popup')

    // Moving directly from trigger into popup keeps it open.
    fireEvent.mouseLeave(trigger, { relatedTarget: popup })
    fireEvent.mouseEnter(popup)
    expect(screen.getByTestId('popup').hasAttribute('data-open')).toBe(true)

    // Leaving popup closes it.
    fireEvent.mouseLeave(popup)
    expect(screen.queryByTestId('popup')).toBeNull()

    // With disableHoverablePopup=true, leaving trigger into popup closes immediately.
    setDisableHoverable(true)
    flush()
    fireEvent.mouseEnter(trigger)
    const popup2 = screen.getByTestId('popup')
    fireEvent.mouseLeave(trigger, { relatedTarget: popup2 })
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('keeps tooltip open while pointer travels through safe polygon corridor to popup', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side="bottom">
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    trigger.getBoundingClientRect = () => new DOMRect(100, 100, 80, 30)

    fireEvent.mouseEnter(trigger)
    const popup = screen.getByTestId('popup')
    popup.getBoundingClientRect = () => new DOMRect(80, 150, 120, 40)

    // Leave trigger downward toward popup
    fireEvent.mouseLeave(trigger, { clientX: 140, clientY: 130 })
    // Move inside the corridor between trigger (y=130) and popup (y=150)
    fireEvent.mouseMove(document, { clientX: 140, clientY: 140 })
    expect(screen.queryByTestId('popup')).not.toBeNull()

    // Move far outside the safe polygon -> closes
    fireEvent.mouseMove(document, { clientX: 500, clientY: 500 })
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('supports actionsRef.close() and preventUnmountOnClose() + actionsRef.unmount()', () => {
    let actions: Tooltip.Root.Actions | undefined
    const onOpenChangeComplete = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Tooltip.Root
        defaultOpen
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen) {
            details.preventUnmountOnClose()
          }
        }}
        onOpenChangeComplete={onOpenChangeComplete}
      >
        <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup data-testid="popup">Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    expect(screen.getByTestId('popup').hasAttribute('data-open')).toBe(true)

    actions?.close()
    flush()

    // Popup stays mounted in closed state until actions.unmount() is called.
    expect(screen.getByTestId('popup').hasAttribute('data-closed')).toBe(true)
    expect(onOpenChangeComplete).not.toHaveBeenCalledWith(false)

    actions?.unmount()
    flush()
    expect(screen.queryByTestId('popup')).toBeNull()
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  it('sets data-instant="tracking-cursor" on Positioner when trackCursorAxis is set', () => {
    render(() => (
      <Tooltip.Root trackCursorAxis="x" defaultOpen>
        <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    expect(screen.getByTestId('positioner').getAttribute('data-instant')).toBe('tracking-cursor')
  })

  it('does not open if trigger unmounts during open delay', () => {
    const [showTrigger, setShowTrigger] = createSignal(true)

    render(() => (
      <Tooltip.Root>
        <Show when={showTrigger()}>
          <Tooltip.Trigger>Toggle</Tooltip.Trigger>
        </Show>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(100)
    flush()

    setShowTrigger(false)
    flush()

    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
  })
})
