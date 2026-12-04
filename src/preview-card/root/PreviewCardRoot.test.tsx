import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { PreviewCard } from '../index'
import { CLOSE_DELAY, OPEN_DELAY } from '../utils/constants'

afterEach(() => {
  vi.useRealTimers()
})

describe('<PreviewCard.Root />', () => {
  it('opens on hover after OPEN_DELAY and closes on unhover after CLOSE_DELAY', () => {
    vi.useFakeTimers()

    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup data-testid="popup">Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    expect(screen.queryByText('Content')).toBeNull()

    fireEvent.mouseEnter(trigger)
    fireEvent.mouseMove(trigger)
    expect(screen.queryByText('Content')).toBeNull()

    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    fireEvent.mouseLeave(trigger)
    expect(screen.getByText('Content')).toBeTruthy()

    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
  })

  it('opens on focus after OPEN_DELAY and closes on blur after CLOSE_DELAY', () => {
    vi.useFakeTimers()

    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup data-testid="popup">Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.focus(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()

    expect(screen.getByText('Content')).toBeTruthy()
    expect(screen.getByTestId('popup').getAttribute('data-instant')).toBe('focus')

    fireEvent.blur(trigger)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()

    expect(screen.queryByText('Content')).toBeNull()
  })

  it('sets data-instant="focus" on focus open and data-instant="dismiss" on Escape close', () => {
    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#" delay={0}>
          Link
        </PreviewCard.Trigger>
        <PreviewCard.Portal keepMounted>
          <PreviewCard.Positioner>
            <PreviewCard.Popup data-testid="popup">Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    const popup = screen.getByTestId('popup')
    expect(popup.hasAttribute('data-instant')).toBe(false)

    fireEvent.focus(trigger)
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.getAttribute('data-instant')).toBe('focus')

    fireEvent.keyDown(trigger, { key: 'Escape' })
    expect(popup.hasAttribute('data-open')).toBe(false)
    expect(popup.getAttribute('data-instant')).toBe('dismiss')
  })

  it('supports controlled open and onOpenChange with cancelable eventDetails', () => {
    vi.useFakeTimers()
    const handleChange = vi.fn<(...args: Array<any>) => any>()

    function App() {
      const [open, setOpen] = createSignal(false)
      return (
        <PreviewCard.Root
          open={open()}
          onOpenChange={(nextOpen, details) => {
            handleChange(nextOpen, details.reason)
            setOpen(nextOpen)
          }}
        >
          <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner>
              <PreviewCard.Popup>Content</PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    }

    render(() => <App />)
    const trigger = screen.getByRole('link', { name: 'Link' })

    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    fireEvent.mouseLeave(trigger)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()
    expect(screen.queryByText('Content')).toBeNull()

    expect(handleChange).toHaveBeenCalledTimes(2)
    expect(handleChange).toHaveBeenNthCalledWith(1, true, REASONS.triggerHover)
    expect(handleChange).toHaveBeenNthCalledWith(2, false, REASONS.triggerHover)
  })

  it('respects details.cancel() in onOpenChange', () => {
    render(() => (
      <PreviewCard.Root
        onOpenChange={(_next, details) => {
          details.cancel()
        }}
      >
        <PreviewCard.Trigger href="#" delay={0}>
          Link
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('does not close after hovering out of a popup opened externally', () => {
    vi.useFakeTimers()

    function App() {
      const [open, setOpen] = createSignal(false)
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Show
          </button>
          <PreviewCard.Root open={open()} onOpenChange={setOpen}>
            <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
            <PreviewCard.Portal>
              <PreviewCard.Positioner data-testid="positioner">
                <PreviewCard.Popup>Content</PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          </PreviewCard.Root>
        </>
      )
    }

    render(() => <App />)
    fireEvent.click(screen.getByRole('button', { name: 'Show' }))
    expect(screen.getByText('Content')).toBeTruthy()

    const positioner = screen.getByTestId('positioner')
    fireEvent.mouseEnter(positioner)
    fireEvent.mouseLeave(positioner)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()

    expect(screen.getByText('Content')).toBeTruthy()
  })

  it('closes after hovering out of a popup opened by its trigger', () => {
    vi.useFakeTimers()

    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    const positioner = screen.getByTestId('positioner')
    fireEvent.mouseLeave(trigger, { relatedTarget: positioner })
    fireEvent.mouseEnter(positioner)
    fireEvent.mouseLeave(positioner)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()

    expect(screen.queryByText('Content')).toBeNull()
  })

  it('does not call onOpenChange again when trigger is re-hovered while open', () => {
    vi.useFakeTimers()
    const handleChange = vi.fn<(...args: Array<any>) => any>()

    function App() {
      const [open, setOpen] = createSignal(false)
      return (
        <PreviewCard.Root
          open={open()}
          onOpenChange={(nextOpen) => {
            handleChange(nextOpen)
            setOpen(nextOpen)
          }}
        >
          <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner>
              <PreviewCard.Popup>Content</PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    }

    render(() => <App />)
    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()
    expect(handleChange).toHaveBeenCalledTimes(1)

    fireEvent.mouseLeave(trigger)
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(OPEN_DELAY)
    flush()

    expect(screen.getByText('Content')).toBeTruthy()
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('supports defaultOpen: closes on trigger unhover, stays open on positioner unhover', () => {
    vi.useFakeTimers()

    render(() => (
      <PreviewCard.Root defaultOpen>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    fireEvent.mouseEnter(positioner)
    fireEvent.mouseLeave(positioner)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseLeave(trigger)
    vi.advanceTimersByTime(CLOSE_DELAY)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('respects custom delay and closeDelay props', () => {
    vi.useFakeTimers()

    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#" delay={100} closeDelay={100}>
          Link
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(50)
    flush()
    expect(screen.queryByText('Content')).toBeNull()

    vi.advanceTimersByTime(50)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    fireEvent.mouseLeave(trigger)
    vi.advanceTimersByTime(50)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    vi.advanceTimersByTime(50)
    flush()
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('reports the active trigger for an Escape close and reopens on hover', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <PreviewCard.Root onOpenChange={onOpenChange}>
        <PreviewCard.Trigger href="#" delay={100}>
          Link
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(100)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()

    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(screen.queryByText('Content')).toBeNull()
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.escapeKey, trigger }),
    )

    fireEvent.mouseEnter(trigger)
    vi.advanceTimersByTime(100)
    flush()
    expect(screen.getByText('Content')).toBeTruthy()
  })

  it('supports actionsRef.close and actionsRef.unmount with preventUnmountOnClose', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    let actions: PreviewCard.Root.Actions | undefined

    render(() => (
      <PreviewCard.Root
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(nextOpen, details) => {
          onOpenChange(nextOpen, details)
          if (!nextOpen) {
            details.preventUnmountOnClose()
          }
        }}
      >
        <PreviewCard.Trigger href="#" delay={0} closeDelay={0}>
          Link
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Link' })
    fireEvent.mouseEnter(trigger)
    expect(screen.queryByTestId('positioner')).not.toBeNull()

    actions?.close()
    flush()
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.imperativeAction }),
    )
    expect(screen.queryByTestId('positioner')).not.toBeNull()

    actions?.unmount()
    flush()
    expect(screen.queryByTestId('positioner')).toBeNull()
  })

  it('keeps the payload while a controlled reopen moves to another trigger', () => {
    const handle = PreviewCard.createHandle<string>()
    const payloads: Array<string | undefined> = []
    let setState!: (state: { open: boolean; triggerId: string | null }) => void

    function App() {
      const [state, setStateInternal] = createSignal<{ open: boolean; triggerId: string | null }>({
        open: true,
        triggerId: 'first',
      })
      setState = setStateInternal

      return (
        <>
          <PreviewCard.Trigger handle={handle} id="first" payload="First">
            First
          </PreviewCard.Trigger>
          <PreviewCard.Trigger handle={handle} id="second" payload="Second">
            Second
          </PreviewCard.Trigger>
          <PreviewCard.Root handle={handle} open={state().open} triggerId={state().triggerId}>
            {(props) => (
              <PreviewCard.Portal>
                <PreviewCard.Positioner>
                  <PreviewCard.Popup>
                    {(() => {
                      const p = props.payload
                      payloads.push(p)
                      return p
                    })()}
                  </PreviewCard.Popup>
                </PreviewCard.Positioner>
              </PreviewCard.Portal>
            )}
          </PreviewCard.Root>
        </>
      )
    }

    render(() => <App />)
    setState({ open: false, triggerId: null })
    flush()

    payloads.length = 0
    setState({ open: true, triggerId: 'second' })
    flush()

    expect(payloads).not.toContain(undefined)
    expect(payloads.at(-1)).toBe('Second')
  })

  describe('nested preview card interactions', () => {
    it('keeps parent open when clicking or hovering nested trigger', () => {
      render(() => (
        <PreviewCard.Root defaultOpen>
          <PreviewCard.Trigger href="#">Parent</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner data-testid="parent-positioner">
              <PreviewCard.Popup data-testid="parent-popup">
                <PreviewCard.Root>
                  <PreviewCard.Trigger href="#" data-testid="child-trigger" delay={0}>
                    Child
                  </PreviewCard.Trigger>
                  <PreviewCard.Portal>
                    <PreviewCard.Positioner data-testid="child-positioner">
                      <PreviewCard.Popup data-testid="child-popup">Child content</PreviewCard.Popup>
                    </PreviewCard.Positioner>
                  </PreviewCard.Portal>
                </PreviewCard.Root>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      ))

      expect(screen.queryByTestId('parent-popup')).not.toBeNull()
      const childTrigger = screen.getByTestId('child-trigger')

      fireEvent.click(childTrigger)
      expect(screen.queryByTestId('parent-popup')).not.toBeNull()

      fireEvent.mouseEnter(childTrigger)
      expect(screen.queryByTestId('parent-popup')).not.toBeNull()
      expect(screen.queryByTestId('child-popup')).not.toBeNull()
    })

    it('closes nested preview card and its parent when the pointer leaves both', () => {
      vi.useFakeTimers()

      render(() => (
        <PreviewCard.Root>
          <PreviewCard.Trigger href="#" data-testid="parent-trigger">
            Parent
          </PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner data-testid="parent-positioner">
              <PreviewCard.Popup data-testid="parent-popup">
                <PreviewCard.Root>
                  <PreviewCard.Trigger href="#" data-testid="child-trigger">
                    Child
                  </PreviewCard.Trigger>
                  <PreviewCard.Portal>
                    <PreviewCard.Positioner data-testid="child-positioner">
                      <PreviewCard.Popup data-testid="child-popup">Child content</PreviewCard.Popup>
                    </PreviewCard.Positioner>
                  </PreviewCard.Portal>
                </PreviewCard.Root>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      ))

      const parentTrigger = screen.getByTestId('parent-trigger')
      fireEvent.mouseEnter(parentTrigger)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()

      const parentPositioner = screen.getByTestId('parent-positioner')
      const childTrigger = screen.getByTestId('child-trigger')

      fireEvent.mouseLeave(parentTrigger, { relatedTarget: parentPositioner })
      fireEvent.mouseEnter(parentPositioner)
      fireEvent.mouseEnter(childTrigger)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()

      const childPositioner = screen.getByTestId('child-positioner')

      fireEvent.mouseLeave(childTrigger, { relatedTarget: childPositioner })
      fireEvent.mouseLeave(parentPositioner, { relatedTarget: childPositioner })
      fireEvent.mouseEnter(childPositioner)

      expect(screen.queryByTestId('parent-popup')).not.toBeNull()
      expect(screen.queryByTestId('child-popup')).not.toBeNull()

      fireEvent.mouseLeave(childPositioner, { relatedTarget: document.body })
      vi.advanceTimersByTime(CLOSE_DELAY + 10)
      flush()

      expect(screen.queryByTestId('child-popup')).toBeNull()
      expect(screen.queryByTestId('parent-popup')).toBeNull()
    })
  })
})
