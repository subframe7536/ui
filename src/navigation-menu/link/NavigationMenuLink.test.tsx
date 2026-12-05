import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { NavigationMenu } from '../index'

describe('<NavigationMenu.Link />', () => {
  describe('prop: closeOnClick', () => {
    it('closes the menu when clicking a link when closeOnClick is true', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>()
      render(() => (
        <NavigationMenu.Root onValueChange={onValueChange}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="popup-1">
                <NavigationMenu.Link href="#link-1" closeOnClick>
                  Link 1
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      ))

      const trigger = screen.getByTestId('trigger-1')
      fireEvent.click(trigger)
      expect(screen.queryByTestId('popup-1')).not.toBeNull()
      expect(trigger.getAttribute('aria-expanded')).toBe('true')

      fireEvent.click(screen.getByRole('link', { name: 'Link 1' }))
      expect(screen.queryByTestId('popup-1')).toBeNull()
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(onValueChange).toHaveBeenLastCalledWith(
        null,
        expect.objectContaining({ reason: REASONS.linkPress }),
      )
    })

    it('does not close the menu when clicking a link when closeOnClick is false', () => {
      render(() => (
        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="popup-1">
                <NavigationMenu.Link href="#link-1" closeOnClick={false}>
                  Link 1
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      ))

      const trigger = screen.getByTestId('trigger-1')
      fireEvent.click(trigger)
      expect(screen.queryByTestId('popup-1')).not.toBeNull()

      fireEvent.click(screen.getByRole('link', { name: 'Link 1' }))
      expect(screen.queryByTestId('popup-1')).not.toBeNull()
      expect(trigger.getAttribute('aria-expanded')).toBe('true')
    })

    it('defaults closeOnClick to false when omitted', () => {
      render(() => (
        <NavigationMenu.Root defaultValue="item-1">
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="popup-1">
                <NavigationMenu.Link href="#link-1">Link 1</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      ))

      fireEvent.click(screen.getByRole('link', { name: 'Link 1' }))
      expect(screen.queryByTestId('popup-1')).not.toBeNull()
    })
  })

  describe('prop: active', () => {
    it('sets aria-current="page" and data-active when active is true', () => {
      render(() => (
        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#" active>
                active
              </NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#" active={false}>
                inactive
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
      ))

      const activeLink = screen.getByRole('link', { name: 'active' })
      const inactiveLink = screen.getByRole('link', { name: 'inactive' })

      expect(activeLink.getAttribute('aria-current')).toBe('page')
      expect(activeLink.hasAttribute('data-active')).toBe(true)
      expect(inactiveLink.getAttribute('aria-current')).toBeNull()
      expect(inactiveLink.hasAttribute('data-active')).toBe(false)
    })

    it('updates aria-current, data-active, and class callback reactively', () => {
      const [active, setActive] = createSignal(false)
      render(() => (
        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Link
                href="#docs"
                active={active()}
                class={(state) => (state.active ? 'link-active' : 'link-idle')}
              >
                Docs
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
      ))

      const link = screen.getByRole('link', { name: 'Docs' })
      expect(link.classList.contains('link-idle')).toBe(true)
      expect(link.getAttribute('aria-current')).toBeNull()

      setActive(true)
      flush()
      expect(link.classList.contains('link-active')).toBe(true)
      expect(link.getAttribute('aria-current')).toBe('page')
      expect(link.hasAttribute('data-active')).toBe(true)
    })
  })

  it('keeps the menu open when a link loses focus without a related target', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="item-1">
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#link-1">Link 1</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup>
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Item 1' })
    fireEvent.click(trigger)

    const link = screen.getByRole('link', { name: 'Link 1' })
    fireEvent.focus(link)
    fireEvent.blur(link, { relatedTarget: null })

    expect(screen.getByRole('link', { name: 'Link 1' })).toBeTruthy()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
  })

  it('closes the menu when focus moves from a top-level link to an outside element', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <div>
        <NavigationMenu.Root defaultValue="item-1" onValueChange={onValueChange}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="content-1">Content 1</NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link href="#top-link">Top Link</NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
        <button type="button" data-testid="outside">
          Outside
        </button>
      </div>
    ))

    const link = screen.getByRole('link', { name: 'Top Link' })
    const outside = screen.getByTestId('outside')
    fireEvent.focus(link)
    fireEvent.blur(link, { relatedTarget: outside })
    flush()

    expect(screen.queryByTestId('content-1')).toBeNull()
    expect(onValueChange).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ reason: REASONS.focusOut }),
    )
  })

  it('supports custom render prop, style callback, onClick, and ref forwarding', () => {
    let linkEl: HTMLElement | undefined
    const onClick = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link
              active
              onClick={onClick}
              style={(state) => ({ 'font-weight': state.active ? '700' : '400' })}
              render={(props, state) => (
                <a {...props} href="#custom" data-is-active={String(state.active)}>
                  Custom Link
                </a>
              )}
              ref={(el) => {
                linkEl = el
              }}
            />
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    ))

    const link = screen.getByRole('link', { name: 'Custom Link' })
    expect(linkEl).toBe(link)
    expect(link.getAttribute('data-is-active')).toBe('true')
    expect(link.style.fontWeight).toBe('700')

    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
