import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

import type { MenuBackdropState } from './MenuBackdrop'

describe('<Menu.Backdrop />', () => {
  it('renders with role="presentation" and data-open when menu is open', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Backdrop data-testid="backdrop" />
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.getAttribute('data-open')).toBe('')
  })

  it('does not start an entry transition phase when initially open (uncontrolled and controlled)', () => {
    const uncontrolledStatuses = new Set<MenuBackdropState['transitionStatus']>()
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Backdrop
          data-testid="uncontrolled-backdrop"
          render={(p, state) => {
            uncontrolledStatuses.add(state.transitionStatus)
            return <div {...p} />
          }}
        />
      </Menu.Root>
    ))
    expect(uncontrolledStatuses).toEqual(new Set(['idle']))

    const controlledStatuses = new Set<MenuBackdropState['transitionStatus']>()
    render(() => (
      <Menu.Root open>
        <Menu.Backdrop
          data-testid="controlled-backdrop"
          render={(p, state) => {
            controlledStatuses.add(state.transitionStatus)
            return <div {...p} />
          }}
        />
      </Menu.Root>
    ))
    expect(controlledStatuses).toEqual(new Set(['idle']))
  })

  it('sets pointer-events: none style on backdrop when opened by hover', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger delay={0} openOnHover>
          Open
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Backdrop data-testid="backdrop" />
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    fireEvent.pointerEnter(trigger, { pointerType: 'mouse' })
    flush()

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.style.pointerEvents).toBe('none')
  })

  it('does not set pointer-events: none style on backdrop when opened by click', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger delay={0}>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Backdrop data-testid="backdrop" />
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.style.pointerEvents).not.toBe('none')
  })

  it('supports custom render prop, class callback, and hides when closed with keepMounted', () => {
    const [open, setOpen] = createSignal(true)
    render(() => (
      <Menu.Root open={open()} onOpenChange={setOpen}>
        <Menu.Portal keepMounted>
          <Menu.Backdrop
            data-testid="backdrop"
            render={(p) => <section {...p} />}
            class={(state) => (state.open ? 'open-cls' : 'closed-cls')}
          />
        </Menu.Portal>
      </Menu.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.tagName).toBe('SECTION')
    expect(backdrop.className).toBe('open-cls')
    expect(backdrop.hasAttribute('hidden')).toBe(false)

    setOpen(false)
    flush()
    expect(backdrop.className).toBe('closed-cls')
    expect(backdrop.hasAttribute('hidden')).toBe(true)
  })
})
