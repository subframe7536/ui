import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { NavigationMenu } from '../index'
import { OPEN_DELAY } from '../utils/constants'

function TestNavigationMenu() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List data-testid="top-level-list">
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
  )
}

function TestInlineNestedNavigationMenu() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="item-1">
          <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
          <NavigationMenu.Content data-testid="popup-1">
            <NavigationMenu.Root defaultValue="nested-item-1">
              <NavigationMenu.List data-testid="inline-nested-list">
                <NavigationMenu.Item value="nested-item-1">
                  <NavigationMenu.Trigger data-testid="nested-trigger-1">
                    Nested Item 1
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content data-testid="nested-popup-1">
                    <NavigationMenu.Link href="#nested-link-1">Nested Link 1</NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>

              <NavigationMenu.Viewport data-testid="inline-nested-viewport" />
            </NavigationMenu.Root>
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
  )
}

describe('<NavigationMenu.Root /> (WebKit safe-polygon scoping)', () => {
  it('blocks top-level list pointer events for hover-open menus without blocking document.body', () => {
    vi.useFakeTimers()
    try {
      render(() => <TestNavigationMenu />)
      const trigger = screen.getByTestId('trigger-1')

      fireEvent.mouseEnter(trigger)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()

      const topLevelList = screen.getByTestId('top-level-list')
      expect(screen.queryByTestId('popup-1')).not.toBeNull()
      expect(topLevelList.style.pointerEvents).toBe('none')
      expect(document.body.style.pointerEvents).toBe('')
    } finally {
      vi.useRealTimers()
    }
  })

  it('keeps nested safe-polygon pointer events scoped to the inline nested list', () => {
    vi.useFakeTimers()
    try {
      render(() => <TestInlineNestedNavigationMenu />)
      const trigger1 = screen.getByTestId('trigger-1')

      fireEvent.mouseEnter(trigger1)
      vi.advanceTimersByTime(OPEN_DELAY)
      flush()

      const nestedList = screen.getByTestId('inline-nested-list')
      const nestedTrigger1 = screen.getByTestId('nested-trigger-1')
      fireEvent.mouseEnter(nestedTrigger1)

      expect(nestedList.style.pointerEvents).toBe('none')
      expect(document.body.style.pointerEvents).toBe('')
    } finally {
      vi.useRealTimers()
    }
  })
})
