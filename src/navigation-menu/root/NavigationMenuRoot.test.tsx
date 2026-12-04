import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { NavigationMenu } from '../index'
import type { NavigationMenuRootActions, NavigationMenuRootChangeEventDetails } from '../index'
import { CLOSE_DELAY, OPEN_DELAY, PATIENT_CLICK_THRESHOLD } from '../utils/constants'

function BasicMenu(props: Partial<NavigationMenu.Root.Props<any>> = {}) {
  return (
    <NavigationMenu.Root data-testid="root" {...props}>
      <NavigationMenu.List data-testid="list">
        <NavigationMenu.Item value="item-1">
          <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
          <NavigationMenu.Content data-testid="content-1">
            <NavigationMenu.Link href="#link-1">Link 1</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="item-2">
          <NavigationMenu.Trigger data-testid="trigger-2">Item 2</NavigationMenu.Trigger>
          <NavigationMenu.Content data-testid="content-2">
            <NavigationMenu.Link href="#link-2">Link 2</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner data-testid="positioner">
          <NavigationMenu.Popup data-testid="popup">
            <NavigationMenu.Viewport data-testid="viewport" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

describe('<NavigationMenu.Root />', () => {
  it('renders <nav> at root and <div> when nested, without aria-orientation', () => {
    render(() => (
      <NavigationMenu.Root data-testid="root" defaultValue="item-1">
        <NavigationMenu.List data-testid="list">
          <NavigationMenu.Item value="item-1">
            <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Root data-testid="nested-root">
                <NavigationMenu.List data-testid="nested-list">
                  <NavigationMenu.Item value="nested-1">
                    <NavigationMenu.Trigger>Nested 1</NavigationMenu.Trigger>
                  </NavigationMenu.Item>
                </NavigationMenu.List>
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
    ))

    const root = screen.getByTestId('root')
    const list = screen.getByTestId('list')
    const nestedRoot = screen.getByTestId('nested-root')
    const nestedList = screen.getByTestId('nested-list')

    expect(root.tagName).toBe('NAV')
    expect(nestedRoot.tagName).toBe('DIV')
    expect(root.hasAttribute('aria-orientation')).toBe(false)
    expect(list.hasAttribute('aria-orientation')).toBe(false)
    expect(nestedRoot.hasAttribute('aria-orientation')).toBe(false)
    expect(nestedList.hasAttribute('aria-orientation')).toBe(false)
  })

  describe('interactions', () => {
    it('opens on hover with mouse input and closes on hover leave', () => {
      vi.useFakeTimers()
      try {
        render(() => <BasicMenu />)
        const trigger1 = screen.getByTestId('trigger-1')

        fireEvent.mouseEnter(trigger1)
        expect(screen.queryByTestId('content-1')).toBeNull()

        vi.advanceTimersByTime(OPEN_DELAY)
        flush()
        expect(screen.getByTestId('content-1')).toBeTruthy()
        expect(trigger1.getAttribute('aria-expanded')).toBe('true')
        expect(trigger1.hasAttribute('data-popup-open')).toBe(true)

        fireEvent.mouseLeave(trigger1, { relatedTarget: document.body })
        vi.advanceTimersByTime(CLOSE_DELAY)
        flush()
        expect(screen.queryByTestId('content-1')).toBeNull()
        expect(trigger1.getAttribute('aria-expanded')).toBe('false')
      } finally {
        vi.useRealTimers()
      }
    })

    it('clears top-level safe-polygon pointer events on trigger pointerdown', () => {
      vi.useFakeTimers()
      try {
        render(() => <BasicMenu />)
        const trigger1 = screen.getByTestId('trigger-1')
        const list = screen.getByTestId('list')

        fireEvent.mouseEnter(trigger1)
        vi.advanceTimersByTime(OPEN_DELAY)
        flush()
        expect(list.style.pointerEvents).toBe('none')

        fireEvent.pointerDown(trigger1, { pointerType: 'mouse' })
        expect(list.style.pointerEvents).toBe('')
      } finally {
        vi.useRealTimers()
      }
    })

    it('scopes safe-polygon pointer events to document.body for a custom list element', () => {
      vi.useFakeTimers()
      try {
        render(() => (
          <NavigationMenu.Root>
            <NavigationMenu.List render="div" data-testid="custom-list">
              <NavigationMenu.Item value="item-1">
                <NavigationMenu.Trigger data-testid="trigger-1">Item 1</NavigationMenu.Trigger>
                <NavigationMenu.Content data-testid="content-1">Content 1</NavigationMenu.Content>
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

        const trigger1 = screen.getByTestId('trigger-1')
        fireEvent.mouseEnter(trigger1)
        vi.advanceTimersByTime(OPEN_DELAY)
        flush()

        expect(document.body.style.pointerEvents).toBe('none')
        fireEvent.pointerDown(trigger1, { pointerType: 'mouse' })
        expect(document.body.style.pointerEvents).toBe('')
      } finally {
        vi.useRealTimers()
      }
    })

    it('opens on click and switches without closing when clicking another trigger', () => {
      render(() => <BasicMenu />)
      const trigger1 = screen.getByTestId('trigger-1')
      const trigger2 = screen.getByTestId('trigger-2')

      fireEvent.click(trigger1)
      expect(screen.getByTestId('content-1')).toBeTruthy()
      expect(trigger1.getAttribute('aria-controls')).toBe(screen.getByTestId('popup').id)

      fireEvent.click(trigger2)
      expect(screen.queryByTestId('content-1')).toBeNull()
      expect(screen.getByTestId('content-2')).toBeTruthy()
      expect(trigger2.getAttribute('aria-expanded')).toBe('true')

      fireEvent.click(trigger2)
      expect(screen.queryByTestId('content-2')).toBeNull()
    })

    it('does not open on hover with touch input, but opens and switches on click', () => {
      vi.useFakeTimers()
      try {
        render(() => <BasicMenu />)
        const trigger1 = screen.getByTestId('trigger-1')
        const trigger2 = screen.getByTestId('trigger-2')

        fireEvent.pointerEnter(trigger1, { pointerType: 'touch' })
        fireEvent.mouseEnter(trigger1)
        vi.advanceTimersByTime(OPEN_DELAY + 50)
        flush()
        expect(screen.queryByTestId('content-1')).toBeNull()

        fireEvent.pointerDown(trigger1, { pointerType: 'touch' })
        fireEvent.click(trigger1)
        expect(screen.getByTestId('content-1')).toBeTruthy()

        fireEvent.pointerDown(trigger2, { pointerType: 'touch' })
        fireEvent.click(trigger2)
        expect(screen.getByTestId('content-2')).toBeTruthy()
      } finally {
        vi.useRealTimers()
      }
    })

    it('respects patient click threshold after hover open', () => {
      vi.useFakeTimers()
      try {
        render(() => <BasicMenu />)
        const trigger1 = screen.getByTestId('trigger-1')

        fireEvent.mouseEnter(trigger1)
        vi.advanceTimersByTime(OPEN_DELAY)
        flush()
        expect(screen.getByTestId('content-1')).toBeTruthy()

        // Click within patient threshold stays open
        vi.advanceTimersByTime(PATIENT_CLICK_THRESHOLD - 100)
        flush()
        fireEvent.click(trigger1)
        expect(screen.getByTestId('content-1')).toBeTruthy()

        // Click after patient threshold closes
        vi.advanceTimersByTime(200)
        flush()
        fireEvent.click(trigger1)
        expect(screen.queryByTestId('content-1')).toBeNull()
      } finally {
        vi.useRealTimers()
      }
    })

    it('closes on Escape and returns focus to the trigger', () => {
      render(() => <BasicMenu />)
      const trigger1 = screen.getByTestId('trigger-1')
      trigger1.focus()
      fireEvent.click(trigger1)

      const link = screen.getByRole('link', { name: 'Link 1' })
      link.focus()
      expect(document.activeElement).toBe(link)

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByTestId('content-1')).toBeNull()
      expect(document.activeElement).toBe(trigger1)
    })

    it('closes on outside press and does not return focus to the trigger', () => {
      render(() => (
        <div>
          <BasicMenu />
          <button type="button" data-testid="outside">
            Outside
          </button>
        </div>
      ))

      const trigger1 = screen.getByTestId('trigger-1')
      const outside = screen.getByTestId('outside')
      fireEvent.click(trigger1)
      expect(screen.getByTestId('content-1')).toBeTruthy()

      outside.focus()
      fireEvent.pointerDown(outside, { button: 0, pointerType: 'mouse' })
      expect(screen.queryByTestId('content-1')).toBeNull()
      expect(document.activeElement).toBe(outside)
    })
  })

  describe('prop: value, defaultValue, and onValueChange', () => {
    it('supports defaultValue and controlled value including falsy values', () => {
      const [val, setVal] = createSignal<number | null>(0)
      const onValueChange = vi.fn<(...args: Array<any>) => any>((next: number | null) =>
        setVal(next),
      )

      render(() => (
        <NavigationMenu.Root value={val()} onValueChange={onValueChange}>
          <NavigationMenu.List>
            <NavigationMenu.Item value={0}>
              <NavigationMenu.Trigger data-testid="trigger-0">Zero</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="content-0">Zero content</NavigationMenu.Content>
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

      expect(screen.getByTestId('content-0')).toBeTruthy()
      fireEvent.click(screen.getByTestId('trigger-0'))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0]?.[0]).toBeNull()
      expect((onValueChange.mock.calls[0] as any)?.[1]?.reason).toBe(REASONS.triggerPress)
      expect(screen.queryByTestId('content-0')).toBeNull()
    })

    it('does not open when onValueChange cancels the interaction', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>(
        (_next: string | null, details: NavigationMenuRootChangeEventDetails) => {
          details.cancel()
        },
      )

      render(() => <BasicMenu onValueChange={onValueChange} />)
      fireEvent.click(screen.getByTestId('trigger-1'))

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(screen.queryByTestId('content-1')).toBeNull()
    })

    it('respects event.preventBaseUIHandler() on trigger click', () => {
      render(() => (
        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger
                data-testid="trigger-1"
                onClick={(event) => {
                  event.preventBaseUIHandler()
                }}
              >
                Item 1
              </NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="content-1">Content 1</NavigationMenu.Content>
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

      fireEvent.click(screen.getByTestId('trigger-1'))
      expect(screen.queryByTestId('content-1')).toBeNull()
    })

    it('does not emit a duplicate onValueChange when opening via ArrowDown', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>()
      render(() => <BasicMenu onValueChange={onValueChange} />)

      const trigger1 = screen.getByTestId('trigger-1')
      trigger1.focus()
      fireEvent.keyDown(trigger1, { key: 'ArrowDown' })

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0]?.[0]).toBe('item-1')
      expect(onValueChange.mock.calls[0]?.[1].reason).toBe(REASONS.listNavigation)
    })
  })

  describe('prop: delay and closeDelay', () => {
    it('respects custom delay and closeDelay values', () => {
      vi.useFakeTimers()
      try {
        render(() => <BasicMenu delay={200} closeDelay={300} />)
        const trigger1 = screen.getByTestId('trigger-1')

        fireEvent.mouseEnter(trigger1)
        vi.advanceTimersByTime(150)
        flush()
        expect(screen.queryByTestId('content-1')).toBeNull()

        vi.advanceTimersByTime(50)
        flush()
        expect(screen.getByTestId('content-1')).toBeTruthy()

        fireEvent.mouseLeave(trigger1, { relatedTarget: document.body })
        vi.advanceTimersByTime(250)
        flush()
        expect(screen.getByTestId('content-1')).toBeTruthy()

        vi.advanceTimersByTime(50)
        flush()
        expect(screen.queryByTestId('content-1')).toBeNull()
      } finally {
        vi.useRealTimers()
      }
    })
  })

  describe('prop: disabled', () => {
    it('does not open on hover, click, or keyboard when trigger is disabled', () => {
      vi.useFakeTimers()
      try {
        render(() => (
          <NavigationMenu.Root>
            <NavigationMenu.List>
              <NavigationMenu.Item value="item-1">
                <NavigationMenu.Trigger disabled data-testid="trigger-1">
                  Disabled
                </NavigationMenu.Trigger>
                <NavigationMenu.Content data-testid="content-1">Content</NavigationMenu.Content>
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
        fireEvent.mouseEnter(trigger)
        vi.advanceTimersByTime(OPEN_DELAY)
        flush()
        expect(screen.queryByTestId('content-1')).toBeNull()

        fireEvent.click(trigger)
        expect(screen.queryByTestId('content-1')).toBeNull()

        fireEvent.keyDown(trigger, { key: 'ArrowDown' })
        expect(screen.queryByTestId('content-1')).toBeNull()
      } finally {
        vi.useRealTimers()
      }
    })
  })

  describe('prop: actionsRef', () => {
    it('keeps popup mounted until unmount() when preventUnmountOnClose is called', () => {
      const actionsRef: { current: NavigationMenuRootActions | null } = { current: null }
      const onOpenChangeComplete = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <BasicMenu
          defaultValue="item-1"
          actionsRef={actionsRef}
          onOpenChangeComplete={onOpenChangeComplete}
          onValueChange={(nextValue, details) => {
            if (nextValue === undefined || nextValue === null) {
              details.preventUnmountOnClose()
            }
          }}
        />
      ))

      expect(screen.getByTestId('popup')).toBeTruthy()

      // Calling unmount() while open is ignored
      actionsRef.current?.unmount()
      flush()
      expect(screen.getByTestId('popup')).toBeTruthy()

      // Imperative close triggers preventUnmountOnClose
      actionsRef.current?.close()
      flush()
      const popup = screen.getByTestId('popup')
      expect(popup.hasAttribute('data-closed')).toBe(true)
      expect(popup.hasAttribute('data-ending-style')).toBe(true)
      expect(onOpenChangeComplete).not.toHaveBeenCalledWith(false)

      // Calling close again while closed keeps opt-out intact
      actionsRef.current?.close()
      flush()
      expect(screen.getByTestId('popup')).toBeTruthy()

      // Calling unmount() completes closing once
      actionsRef.current?.unmount()
      flush()
      expect(screen.queryByTestId('popup')).toBeNull()
      expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
      expect(onOpenChangeComplete).toHaveBeenCalledTimes(1)
    })
  })

  describe('nested menus', () => {
    it('renders inline nested viewport and closes all levels when nested closeOnClick link is clicked', () => {
      const parentOnValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <NavigationMenu.Root onValueChange={parentOnValueChange}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="top-1">
              <NavigationMenu.Trigger data-testid="top-trigger">Top 1</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="top-content">
                <NavigationMenu.Root defaultValue="nested-1">
                  <NavigationMenu.List>
                    <NavigationMenu.Item value="nested-1">
                      <NavigationMenu.Trigger data-testid="nested-trigger-1">
                        Nested 1
                        <NavigationMenu.Icon data-testid="nested-icon-1" />
                      </NavigationMenu.Trigger>
                      <NavigationMenu.Content data-testid="nested-content-1">
                        <NavigationMenu.Link href="#nested" closeOnClick>
                          Nested Link
                        </NavigationMenu.Link>
                      </NavigationMenu.Content>
                    </NavigationMenu.Item>
                    <NavigationMenu.Item value="nested-2">
                      <NavigationMenu.Trigger data-testid="nested-trigger-2">
                        Nested 2
                      </NavigationMenu.Trigger>
                      <NavigationMenu.Content data-testid="nested-content-2">
                        Nested Content 2
                      </NavigationMenu.Content>
                    </NavigationMenu.Item>
                  </NavigationMenu.List>
                  <NavigationMenu.Viewport data-testid="nested-viewport" />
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
      ))

      fireEvent.click(screen.getByTestId('top-trigger'))
      expect(screen.getByTestId('nested-content-1')).toBeTruthy()
      expect(screen.getByTestId('nested-icon-1').hasAttribute('data-popup-open')).toBe(true)

      fireEvent.click(screen.getByTestId('nested-trigger-2'))
      expect(screen.getByTestId('nested-content-2')).toBeTruthy()

      fireEvent.click(screen.getByTestId('nested-trigger-1'))
      fireEvent.click(screen.getByRole('link', { name: 'Nested Link' }))

      expect(screen.queryByTestId('top-content')).toBeNull()
      expect(parentOnValueChange).toHaveBeenLastCalledWith(
        null,
        expect.objectContaining({ reason: REASONS.linkPress }),
      )
    })
  })

  describe('solid 2 class, style, ref, and render composition', () => {
    it('supports function class/style, class arrays/objects, ref, and render prop', () => {
      let rootEl: HTMLElement | undefined
      render(() => (
        <NavigationMenu.Root
          data-testid="root"
          defaultValue="item-1"
          ref={(el) => {
            rootEl = el
          }}
          class={(state) => ['base-nav', { 'is-open': state.open }]}
          style={(state) => ({ opacity: state.open ? '1' : '0.5' })}
          render={(props, state) => <section {...props} data-custom-open={String(state.open)} />}
        >
          <NavigationMenu.List>
            <NavigationMenu.Item value="item-1">
              <NavigationMenu.Trigger>Item 1</NavigationMenu.Trigger>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
      ))

      const root = screen.getByTestId('root')
      expect(root.tagName).toBe('SECTION')
      expect(rootEl).toBe(root)
      expect(root.getAttribute('data-custom-open')).toBe('true')
      expect(root.classList.contains('base-nav')).toBe(true)
      expect(root.classList.contains('is-open')).toBe(true)
      expect(root.style.opacity).toBe('1')
    })
  })
})
