import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> initial highlight', () => {
  it('does not highlight any item initially when autoHighlight is false (default)', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByRole('menuitem', { name: 'Apple' }).hasAttribute('data-highlighted')).toBe(
      false,
    )
    expect(screen.getByRole('menuitem', { name: 'Banana' }).hasAttribute('data-highlighted')).toBe(
      false,
    )
  })

  it('does not highlight any item initially when autoHighlight=true and query is empty', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByRole('menuitem', { name: 'Apple' }).hasAttribute('data-highlighted')).toBe(
      false,
    )
  })

  it('highlights first matching item when autoHighlight=true and defaultValue is non-empty', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight defaultValue="ban">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByRole('menuitem', { name: 'Banana' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('highlights first enabled item immediately on open when autoHighlight="always"', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByRole('menuitem', { name: 'Apple' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('skips leading disabled items when autoHighlight="always"', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item disabled>Disabled First</Menu.Item>
                  <Menu.Item>Enabled Second</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(
      screen.getByRole('menuitem', { name: 'Disabled First' }).hasAttribute('data-highlighted'),
    ).toBe(false)
    expect(
      screen.getByRole('menuitem', { name: 'Enabled Second' }).getAttribute('data-highlighted'),
    ).toBe('')
  })

  it('keeps first item highlighted on pointer leave when autoHighlight="always"', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const apple = screen.getByRole('menuitem', { name: 'Apple' })
    fireEvent.pointerMove(apple, { pointerType: 'mouse' })
    fireEvent.pointerLeave(apple, { pointerType: 'mouse' })
    expect(apple.getAttribute('data-highlighted')).toBe('')
  })

  it('highlights first item when opening via trigger click with autoHighlight="always"', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root>
          <Menu.Trigger>Open</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Alpha</Menu.Item>
                  <Menu.Item>Beta</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    flush()
    expect(screen.getByRole('menuitem', { name: 'Alpha' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })
})
