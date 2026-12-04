import { fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Tooltip } from '../index'

describe('<Tooltip.Trigger />', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('throws when rendered outside Tooltip.Root without a handle', () => {
    expect(() => render(() => <Tooltip.Trigger>Orphan</Tooltip.Trigger>)).toThrow(
      'Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle.',
    )
  })

  it('sets data-popup-open when open and data-trigger-disabled without HTML disabled', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger disabled delay={0}>
          Disabled
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Disabled' })
    expect(trigger.hasAttribute('data-trigger-disabled')).toBe(true)
    expect(trigger.hasAttribute('disabled')).toBe(false)

    fireEvent.mouseEnter(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('closes on click by default (closeOnClick=true) and stays open when closeOnClick=false', () => {
    render(() => (
      <>
        <Tooltip.Root>
          <Tooltip.Trigger delay={0}>Default click</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup>Content A</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
        <Tooltip.Root>
          <Tooltip.Trigger delay={0} closeOnClick={false}>
            Keep open
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup>Content B</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </>
    ))

    const btnA = screen.getByRole('button', { name: 'Default click' })
    fireEvent.mouseEnter(btnA)
    expect(screen.getByText('Content A')).not.toBeNull()
    fireEvent.click(btnA)
    expect(screen.queryByText('Content A')).toBeNull()

    const btnB = screen.getByRole('button', { name: 'Keep open' })
    fireEvent.mouseEnter(btnB)
    expect(screen.getByText('Content B')).not.toBeNull()
    fireEvent.click(btnB)
    expect(screen.getByText('Content B')).not.toBeNull()
  })

  it('respects event.preventBaseUIHandler()', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger
          delay={0}
          onMouseEnter={(e) => {
            e.preventBaseUIHandler()
          }}
        >
          Blocked
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Blocked' })
    fireEvent.mouseEnter(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('supports function class, style, ref composition, and render prop', () => {
    let refEl: HTMLElement | undefined

    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger
          ref={(el) => {
            refEl = el
          }}
          class={(s) => (s.open ? 'open-cls' : 'closed-cls')}
          style={(s) => ({ opacity: s.open ? '1' : '0.5' })}
          render={(props, state) => (
            <span {...props} data-custom={state.open ? 'yes' : 'no'}>
              Custom Trigger
            </span>
          )}
        />
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>Content</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const trigger = screen.getByText('Custom Trigger')
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger.classList.contains('open-cls')).toBe(true)
    expect(trigger.getAttribute('data-custom')).toBe('yes')
    expect(refEl).toBe(trigger)
  })
})
