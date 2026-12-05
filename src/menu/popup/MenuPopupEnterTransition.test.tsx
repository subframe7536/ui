import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

import type { MenuPopupState } from './MenuPopup'

describe('<Menu.Popup /> enter transition', () => {
  it('does not set data-starting-style when initially open (uncontrolled)', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('data-starting-style')).toBe(false)
  })

  it('does not set data-starting-style when initially open (controlled)', () => {
    render(() => (
      <Menu.Root open>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('data-starting-style')).toBe(false)
  })

  it('sets data-starting-style when transitioning from closed to open via click', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.getAttribute('data-starting-style')).toBe('')
  })

  it('sets data-starting-style when transitioning from closed to open via controlled signal', () => {
    const [open, setOpen] = createSignal(false)
    render(() => (
      <Menu.Root open={open()}>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    setOpen(true)
    flush()
    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-starting-style')).toBe('')
  })

  it('sets data-instant="click" when opened by click', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(screen.getByRole('menu').getAttribute('data-instant')).toBe('click')
  })

  it('does not set data-instant="click" when opened by hover', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger openOnHover delay={0}>
          Open
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.pointerEnter(screen.getByRole('button', { name: 'Open' }), { pointerType: 'mouse' })
    flush()
    expect(screen.getByRole('menu').getAttribute('data-instant')).not.toBe('click')
  })

  it('reports transitionStatus="idle" when initially open via render callback state', () => {
    let seenStatus: MenuPopupState['transitionStatus'] | undefined
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup
              render={(p, s) => {
                seenStatus = s.transitionStatus
                return <div {...p} />
              }}
            >
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(seenStatus).toBe('idle')
  })

  it('reports transitionStatus="starting" immediately after opening from closed', () => {
    const statuses: Array<MenuPopupState['transitionStatus']> = []
    const [open, setOpen] = createSignal(false)
    render(() => (
      <Menu.Root open={open()}>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup
              class={(s) => {
                statuses.push(s.transitionStatus)
                return ''
              }}
            >
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    setOpen(true)
    flush()
    expect(statuses).toContain('starting')
  })

  it('transitions from data-closed to data-open with keepMounted', () => {
    const [open, setOpen] = createSignal(false)
    render(() => (
      <Menu.Root open={open()}>
        <Menu.Portal keepMounted>
          <Menu.Positioner>
            <Menu.Popup data-testid="popup">
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.getAttribute('data-closed')).toBe('')
    expect(popup.hasAttribute('data-open')).toBe(false)

    setOpen(true)
    flush()
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('data-closed')).toBe(false)
  })

  it('sets data-starting-style on submenu popup when opened from closed', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup data-testid="sub-popup">
                      <Menu.Item>Sub item</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('menuitem', { name: 'More' }))
    const subPopup = screen.getByTestId('sub-popup')
    expect(subPopup.getAttribute('data-open')).toBe('')
    expect(subPopup.getAttribute('data-starting-style')).toBe('')
  })

  it('does not set data-starting-style on initially open submenu popup', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.SubmenuRoot defaultOpen>
                <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup data-testid="sub-popup">
                      <Menu.Item>Sub item</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const subPopup = screen.getByTestId('sub-popup')
    expect(subPopup.getAttribute('data-open')).toBe('')
    expect(subPopup.hasAttribute('data-starting-style')).toBe(false)
  })

  it('re-enters starting style on second open after close', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    fireEvent.click(trigger)
    expect(screen.getByRole('menu').getAttribute('data-starting-style')).toBe('')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()

    fireEvent.click(trigger)
    expect(screen.getByRole('menu').getAttribute('data-starting-style')).toBe('')
  })

  it('preserves data-open and removes data-starting-style after animation frames', async () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const popup = screen.getByRole('menu')
    expect(popup.getAttribute('data-open')).toBe('')

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve())
      })
    })
    expect(popup.getAttribute('data-open')).toBe('')
    expect(popup.hasAttribute('data-starting-style')).toBe(false)
  })
})
