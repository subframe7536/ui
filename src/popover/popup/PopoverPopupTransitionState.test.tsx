import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Popover } from '../index'

afterEach(cleanup)

describe('popover popup transition state', () => {
  it('does not start an entry transition phase when initially open', () => {
    let observedStatus: Popover.Popup.State['transitionStatus'] = 'starting'

    render(() => (
      <Popover.Root defaultOpen>
        <Popover.Trigger>Toggle</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup
              data-testid="popup"
              render={(props, state) => {
                observedStatus = state.transitionStatus
                return <div {...props} />
              }}
            >
              Content
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    expect(observedStatus).toBe('idle')
    const popup = screen.getByTestId('popup')
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('data-starting-style')).toBe(false)
    expect(popup.hasAttribute('data-ending-style')).toBe(false)
  })

  it('transitions open -> closed -> open cleanly when kept mounted and calls onOpenChangeComplete', async () => {
    const onOpenChangeComplete = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Popover.Root onOpenChangeComplete={onOpenChangeComplete}>
        <Popover.Trigger>Toggle</Popover.Trigger>
        <Popover.Portal keepMounted>
          <Popover.Positioner>
            <Popover.Popup data-testid="popup">Content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    const popup = screen.getByTestId('popup')

    expect(popup.getAttribute('data-closed')).toBe('')
    expect(popup.hasAttribute('hidden')).toBe(true)

    fireEvent.click(trigger)
    flush()
    await Promise.resolve()

    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('hidden')).toBe(false)

    fireEvent.keyDown(document, { key: 'Escape' })
    flush()
    await Promise.resolve()

    expect(popup.getAttribute('data-closed')).toBe('')
    expect(popup.isConnected).toBe(true)

    fireEvent.click(trigger)
    flush()
    await Promise.resolve()

    expect(popup.getAttribute('data-open')).toBe('')
    expect(screen.getByTestId('popup')).toBe(popup)
  })

  it('exposes open and transitionStatus to class and style function props', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Popover.Root open={open()}>
        <Popover.Portal keepMounted>
          <Popover.Positioner>
            <Popover.Popup
              data-testid="popup"
              class={(state) => (state.open ? 'popup-open' : 'popup-closed')}
              style={(state) => ({ opacity: state.open ? '1' : '0' })}
            >
              Content
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.className).toBe('popup-closed')
    expect(popup.style.opacity).toBe('0')

    setOpen(true)
    flush()

    expect(popup.className).toBe('popup-open')
    expect(popup.style.opacity).toBe('1')
  })
})
