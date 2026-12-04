import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Tooltip } from '../index'

describe('<Tooltip.Root /> detached triggers', () => {
  it('opens and updates payload across multiple detached triggers', () => {
    const handle = Tooltip.createHandle<{ label: string }>()

    render(() => (
      <>
        <Tooltip.Trigger handle={handle} id="t1" delay={0} payload={{ label: 'First tooltip' }}>
          One
        </Tooltip.Trigger>
        <Tooltip.Trigger handle={handle} id="t2" delay={0} payload={{ label: 'Second tooltip' }}>
          Two
        </Tooltip.Trigger>
        <Tooltip.Root handle={handle}>
          {(ctx) => (
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup data-testid="popup">{ctx.payload?.label}</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </>
    ))

    const t1 = screen.getByRole('button', { name: 'One' })
    const t2 = screen.getByRole('button', { name: 'Two' })

    fireEvent.mouseEnter(t1)
    expect(screen.getByTestId('popup')?.textContent).toBe('First tooltip')
    expect(t1.hasAttribute('data-popup-open')).toBe(true)
    expect(t2.hasAttribute('data-popup-open')).toBe(false)

    fireEvent.mouseEnter(t2)
    expect(screen.getByTestId('popup')?.textContent).toBe('Second tooltip')
    expect(t2.hasAttribute('data-popup-open')).toBe(true)
    expect(t1.hasAttribute('data-popup-open')).toBe(false)

    fireEvent.mouseLeave(t2)
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('supports imperative handle.open(triggerId), handle.close(), and handle.isOpen', () => {
    const handle = Tooltip.createHandle<string>()

    // Calls before mount are safely ignored.
    expect(handle.isOpen).toBe(false)
    expect(() => handle.open('t1')).not.toThrow()
    expect(() => handle.close()).not.toThrow()

    render(() => (
      <>
        <Tooltip.Trigger handle={handle} id="t1" payload="Alpha">
          One
        </Tooltip.Trigger>
        <Tooltip.Trigger handle={handle} id="t2" payload="Beta">
          Two
        </Tooltip.Trigger>
        <Tooltip.Root handle={handle}>
          {(ctx) => (
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup data-testid="popup">{ctx.payload}</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </>
    ))

    handle.open('t2')
    flush()
    expect(handle.isOpen).toBe(true)
    expect(screen.getByTestId('popup')?.textContent).toBe('Beta')

    handle.close()
    flush()
    expect(handle.isOpen).toBe(false)
    expect(screen.queryByTestId('popup')).toBeNull()
  })

  it('supports controlled open and triggerId with detached triggers', () => {
    const handle = Tooltip.createHandle<string>()
    const [open, setOpen] = createSignal(false)
    const [triggerId, setTriggerId] = createSignal<string | null>(null)

    render(() => (
      <>
        <Tooltip.Trigger handle={handle} id="first" delay={0} payload="First">
          First
        </Tooltip.Trigger>
        <Tooltip.Trigger handle={handle} id="second" delay={0} payload="Second">
          Second
        </Tooltip.Trigger>
        <Tooltip.Root
          handle={handle}
          open={open()}
          triggerId={triggerId()}
          onOpenChange={(nextOpen, details) => {
            setOpen(nextOpen)
            setTriggerId(nextOpen ? (details.trigger?.id ?? null) : null)
          }}
        >
          {(ctx) => (
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup data-testid="popup">{ctx.payload}</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </>
    ))

    const first = screen.getByRole('button', { name: 'First' })
    const second = screen.getByRole('button', { name: 'Second' })

    fireEvent.mouseEnter(first)
    expect(screen.getByTestId('popup')?.textContent).toBe('First')

    fireEvent.mouseEnter(second)
    expect(screen.getByTestId('popup')?.textContent).toBe('Second')

    fireEvent.mouseLeave(second)
    expect(screen.queryByTestId('popup')).toBeNull()
  })
})
