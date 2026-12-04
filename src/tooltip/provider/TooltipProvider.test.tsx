import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, For } from 'solid-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Tooltip } from '../index'
import { OPEN_DELAY } from '../utils/constants'

describe('<Tooltip.Provider />', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('prop: delay', () => {
    it('waits for the delay before showing the tooltip', () => {
      render(() => (
        <Tooltip.Provider delay={10_000}>
          <Tooltip.Root>
            <Tooltip.Trigger>Trigger</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Content</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ))

      const trigger = screen.getByRole('button')
      fireEvent.mouseEnter(trigger)
      fireEvent.mouseMove(trigger)

      expect(screen.queryByText('Content')).toBeNull()

      vi.advanceTimersByTime(1_000)
      flush()
      expect(screen.queryByText('Content')).toBeNull()

      vi.advanceTimersByTime(9_000)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()
    })

    it('respects delay=0', () => {
      render(() => (
        <Tooltip.Provider delay={0}>
          <Tooltip.Root>
            <Tooltip.Trigger>Trigger</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Content</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ))

      const trigger = screen.getByRole('button')
      fireEvent.mouseEnter(trigger)
      fireEvent.mouseMove(trigger)

      expect(screen.queryByText('Content')).not.toBeNull()
    })

    it('respects trigger delay prop over provider delay prop', () => {
      render(() => (
        <Tooltip.Provider delay={10}>
          <Tooltip.Root>
            <Tooltip.Trigger delay={100}>Trigger</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Content</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ))

      const trigger = screen.getByRole('button')
      fireEvent.mouseEnter(trigger)
      fireEvent.mouseMove(trigger)

      expect(screen.queryByText('Content')).toBeNull()

      vi.advanceTimersByTime(99)
      flush()
      expect(screen.queryByText('Content')).toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()
    })
  })

  describe('prop: closeDelay', () => {
    it('waits for the closeDelay before hiding the tooltip', () => {
      render(() => (
        <Tooltip.Provider closeDelay={400}>
          <Tooltip.Root>
            <Tooltip.Trigger>Trigger</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Content</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ))

      const trigger = screen.getByRole('button')
      fireEvent.mouseEnter(trigger)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()

      fireEvent.mouseLeave(trigger)
      vi.advanceTimersByTime(300)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()

      vi.advanceTimersByTime(100)
      flush()
      expect(screen.queryByText('Content')).toBeNull()
    })

    it('uses the latest closeDelay after the prop updates', () => {
      const [closeDelay, setCloseDelay] = createSignal(400)
      render(() => (
        <Tooltip.Provider closeDelay={closeDelay()}>
          <Tooltip.Root>
            <Tooltip.Trigger>Trigger</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Content</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ))

      const trigger = screen.getByRole('button')
      fireEvent.mouseEnter(trigger)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()

      setCloseDelay(1000)
      flush()

      fireEvent.mouseLeave(trigger)
      vi.advanceTimersByTime(999)
      flush()
      expect(screen.queryByText('Content')).not.toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.queryByText('Content')).toBeNull()
    })
  })

  describe('prop: timeout', () => {
    function TwoTooltips(props: {
      timeout: number
      providerDelay?: number
      triggerDelay?: number
    }) {
      return (
        <Tooltip.Provider delay={props.providerDelay ?? 100} timeout={props.timeout}>
          <For each={['One', 'Two']}>
            {(name) => (
              <Tooltip.Root>
                <Tooltip.Trigger delay={props.triggerDelay}>{name}</Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner>
                    <Tooltip.Popup>{`Content ${name}`}</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            )}
          </For>
        </Tooltip.Provider>
      )
    }

    it('opens an adjacent tooltip instantly while the group is active and closes previous', () => {
      render(() => <TwoTooltips timeout={400} />)

      const first = screen.getByRole('button', { name: 'One' })
      const second = screen.getByRole('button', { name: 'Two' })

      fireEvent.mouseEnter(first)
      vi.advanceTimersByTime(100)
      flush()
      expect(screen.queryByText('Content One')).not.toBeNull()

      fireEvent.mouseLeave(first)
      fireEvent.mouseEnter(second)

      expect(screen.queryByText('Content Two')).not.toBeNull()
      expect(screen.queryByText('Content One')).toBeNull()
    })

    it('respects a trigger delay over delay=0 outside the instant phase', () => {
      render(() => <TwoTooltips timeout={400} providerDelay={0} triggerDelay={100} />)

      const first = screen.getByRole('button', { name: 'One' })
      const second = screen.getByRole('button', { name: 'Two' })

      fireEvent.mouseEnter(first)
      vi.advanceTimersByTime(99)
      flush()
      expect(screen.queryByText('Content One')).toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.queryByText('Content One')).not.toBeNull()

      fireEvent.mouseLeave(first)
      fireEvent.mouseEnter(second)
      expect(screen.queryByText('Content Two')).not.toBeNull()
      expect(screen.queryByText('Content One')).toBeNull()

      fireEvent.mouseLeave(second)
      vi.advanceTimersByTime(400)
      flush()

      fireEvent.mouseEnter(first)
      vi.advanceTimersByTime(99)
      flush()
      expect(screen.queryByText('Content One')).toBeNull()

      vi.advanceTimersByTime(1)
      flush()
      expect(screen.queryByText('Content One')).not.toBeNull()
    })

    it('requires the full delay again once the timeout elapses', () => {
      render(() => <TwoTooltips timeout={400} />)

      const first = screen.getByRole('button', { name: 'One' })
      const second = screen.getByRole('button', { name: 'Two' })

      fireEvent.mouseEnter(first)
      vi.advanceTimersByTime(100)
      flush()
      expect(screen.queryByText('Content One')).not.toBeNull()

      fireEvent.mouseLeave(first)
      vi.advanceTimersByTime(400)
      flush()

      fireEvent.mouseEnter(second)
      expect(screen.queryByText('Content Two')).toBeNull()

      vi.advanceTimersByTime(100)
      flush()
      expect(screen.queryByText('Content Two')).not.toBeNull()
    })
  })
})
