import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Popover } from '../index'

describe('popover.Root detached triggers', () => {
  it('opens from detached triggers with distinct payloads', () => {
    const handle = Popover.createHandle<{ label: string }>()

    render(() => (
      <div>
        <Popover.Trigger handle={handle} id="trig-a" payload={{ label: 'Alpha' }}>
          Trigger A
        </Popover.Trigger>
        <Popover.Trigger handle={handle} id="trig-b" payload={{ label: 'Beta' }}>
          Trigger B
        </Popover.Trigger>
        <Popover.Root handle={handle}>
          {({ payload }) => (
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>Payload: {payload?.label ?? 'none'}</Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          )}
        </Popover.Root>
      </div>
    ))

    const trigA = screen.getByRole('button', { name: 'Trigger A' })
    const trigB = screen.getByRole('button', { name: 'Trigger B' })

    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigA)
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('dialog').textContent).toBe('Payload: Alpha')
    expect(trigA.getAttribute('aria-expanded')).toBe('true')
    expect(trigB.getAttribute('aria-expanded')).toBe('false')

    // Switching to Trigger B updates payload while keeping the popover open
    fireEvent.click(trigB)
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('dialog').textContent).toBe('Payload: Beta')
    expect(trigA.getAttribute('aria-expanded')).toBe('false')
    expect(trigB.getAttribute('aria-expanded')).toBe('true')

    // Clicking active Trigger B closes the popover
    fireEvent.click(trigB)
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports imperative handle.open(), handle.openWithPayload(), and handle.close()', () => {
    const handle = Popover.createHandle<string>()

    render(() => (
      <div>
        <Popover.Trigger handle={handle} id="t1" payload="from-t1">
          T1
        </Popover.Trigger>
        <Popover.Root handle={handle}>
          {({ payload }) => (
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>Value: {payload ?? 'empty'}</Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          )}
        </Popover.Root>
      </div>
    ))

    handle.open('t1')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByRole('dialog').textContent).toBe('Value: from-t1')

    handle.openWithPayload('imperative-value')
    flush()
    expect(screen.getByRole('dialog').textContent).toBe('Value: imperative-value')

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('supports controlled triggerId with defaultOpen', () => {
    const handle = Popover.createHandle<string>()
    const [triggerId, setTriggerId] = createSignal<string | null>('first')

    render(() => (
      <div>
        <Popover.Trigger handle={handle} id="first" payload="One">
          First
        </Popover.Trigger>
        <Popover.Trigger handle={handle} id="second" payload="Two">
          Second
        </Popover.Trigger>
        <Popover.Root handle={handle} defaultOpen triggerId={triggerId()}>
          {({ payload }) => (
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>{payload}</Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          )}
        </Popover.Root>
      </div>
    ))

    expect(screen.getByRole('dialog').textContent).toBe('One')
    setTriggerId('second')
    flush()
    expect(screen.getByRole('dialog').textContent).toBe('Two')
  })
})
