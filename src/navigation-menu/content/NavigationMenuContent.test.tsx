import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Content />', () => {
  it('keeps the content mounted (hidden) when keepMounted is true', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content keepMounted data-testid="content-1">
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

    const contents = screen.queryAllByTestId('content-1')
    expect(contents.length).toBe(1)
    expect(contents[0]?.hasAttribute('hidden')).toBe(true)
  })

  it('does not keep the content mounted when keepMounted is false', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content data-testid="content-1">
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

    expect(screen.queryAllByTestId('content-1').length).toBe(0)
  })

  it('moves content into the popup and keeps it there when switching triggers', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List data-testid="list">
          <NavigationMenu.Item value="item-1">
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content keepMounted data-testid="content-1">
              <NavigationMenu.Link href="#link-1">Link 1</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="item-2">
            <NavigationMenu.Trigger>Item 2</NavigationMenu.Trigger>
            <NavigationMenu.Content keepMounted data-testid="content-2">
              <NavigationMenu.Link href="#link-2">Link 2</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup>
              <NavigationMenu.Viewport data-testid="viewport" />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    const list = screen.getByTestId('list')

    fireEvent.click(screen.getByRole('button', { name: 'Item 1' }))
    const viewport = screen.getByTestId('viewport')
    const content1 = screen.getByTestId('content-1')
    expect(viewport.contains(content1)).toBe(true)
    expect(list.contains(content1)).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Item 2' }))
    const content1After = screen.getByTestId('content-1')
    const content2 = screen.getByTestId('content-2')
    expect(viewport.contains(content1After)).toBe(true)
    expect(viewport.contains(content2)).toBe(true)
  })

  it('keeps content mounted inside the popup when closed if the portal is kept mounted', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="item-1">
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content keepMounted data-testid="content-1">
              <NavigationMenu.Link href="#link-1">Link 1</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal keepMounted>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup>
              <NavigationMenu.Viewport data-testid="viewport" />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Item 1' }))
    const viewport = screen.getByTestId('viewport')
    expect(viewport.contains(screen.getByTestId('content-1'))).toBe(true)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByTestId('content-1').hasAttribute('hidden')).toBe(true)
    expect(viewport.contains(screen.getByTestId('content-1'))).toBe(true)
  })
})
