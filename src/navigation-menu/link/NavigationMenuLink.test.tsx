import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Link />', () => {
  it('closes the menu when clicking a link when closeOnClick is true', () => {
    render(() => (
      <NavigationMenu.Root>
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
})
