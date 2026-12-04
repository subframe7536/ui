import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

import type { MenuRootActions } from './MenuRoot'

describe('<Menu.Root />', () => {
  it('opens on trigger click, navigates with arrows/Home/End/typeahead, and closes on Escape', () => {
    const onItemHighlighted = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root onItemHighlighted={onItemHighlighted}>
        <Menu.Trigger>Open menu</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Apple</Menu.Item>
              <Menu.Item disabled>Apricot</Menu.Item>
              <Menu.Item>Banana</Menu.Item>
              <Menu.Item>Cherry</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open menu' })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(trigger)
    const popup = screen.getByRole('menu')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(popup).toBeTruthy()

    fireEvent.keyDown(popup, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Apple' }).getAttribute('data-highlighted')).toBe(
      '',
    )

    // Skips disabled Apricot
    fireEvent.keyDown(popup, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Banana' }).getAttribute('data-highlighted')).toBe(
      '',
    )

    fireEvent.keyDown(popup, { key: 'End' })
    expect(screen.getByRole('menuitem', { name: 'Cherry' }).getAttribute('data-highlighted')).toBe(
      '',
    )

    fireEvent.keyDown(popup, { key: 'Home' })
    expect(screen.getByRole('menuitem', { name: 'Apple' }).getAttribute('data-highlighted')).toBe(
      '',
    )

    // Typeahead
    fireEvent.keyDown(popup, { key: 'c' })
    expect(screen.getByRole('menuitem', { name: 'Cherry' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    expect(onItemHighlighted).toHaveBeenCalled()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('supports controlled open, cancelable onOpenChange, and actionsRef.close()', () => {
    let actions: MenuRootActions | undefined
    const [open, setOpen] = createSignal(false)
    const onOpenChange = vi.fn<(...args: Array<any>) => any>((next: boolean, details) => {
      if (!next && details.reason === 'escape-key') {
        details.cancel()
        return
      }
      setOpen(next)
    })

    render(() => (
      <Menu.Root
        open={open()}
        onOpenChange={onOpenChange}
        actionsRef={(a) => {
          actions = a
        }}
      >
        <Menu.Trigger>Toggle</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>One</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }))
    expect(screen.getByRole('menu')).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('menu')).toBeTruthy()

    actions?.close()
    flush()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('supports nested submenus and closeParentOnEsc', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Main</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Top item</Menu.Item>
              <Menu.SubmenuRoot closeParentOnEsc>
                <Menu.SubmenuTrigger>More</Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner>
                    <Menu.Popup>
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

    const subTrigger = screen.getByRole('menuitem', { name: 'More' })
    fireEvent.click(subTrigger)
    expect(screen.getByRole('menuitem', { name: 'Sub item' })).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menuitem', { name: 'Sub item' })).toBeNull()
    expect(screen.queryByRole('menuitem', { name: 'Top item' })).toBeNull()
  })
})
