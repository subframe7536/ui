import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { NavigationMenu } from '../index'

describe('<NavigationMenu.Trigger />', () => {
  it('renders a native button with aria-expanded="false" by default', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="overview">
            <NavigationMenu.Trigger data-testid="trigger">Overview</NavigationMenu.Trigger>
            <NavigationMenu.Content>Panel</NavigationMenu.Content>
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

    const trigger = screen.getByTestId('trigger')
    expect(trigger.tagName).toBe('BUTTON')
    expect(trigger.getAttribute('type')).toBe('button')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.getAttribute('aria-controls')).toBeNull()
    expect(trigger.hasAttribute('data-popup-open')).toBe(false)
    expect(trigger.hasAttribute('data-pressed')).toBe(false)
  })

  it('sets aria-expanded, aria-controls, data-popup-open, and data-pressed when open', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="overview">
            <NavigationMenu.Trigger data-testid="trigger">Overview</NavigationMenu.Trigger>
            <NavigationMenu.Content>Panel</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup data-testid="popup">
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    const trigger = screen.getByTestId('trigger')
    fireEvent.click(trigger)
    flush()

    const popup = screen.getByTestId('popup')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(popup.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)
    expect(trigger.hasAttribute('data-pressed')).toBe(true)
  })

  it('applies the data-disabled style hook only when disabled', () => {
    const [disabled, setDisabled] = createSignal(true)

    render(() => (
      <div>
        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger disabled={disabled()} data-testid="trigger">
                Overview
              </NavigationMenu.Trigger>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <button type="button" onClick={() => setDisabled(false)}>
          enable
        </button>
      </div>
    ))

    const trigger = screen.getByTestId('trigger')
    expect(trigger.getAttribute('data-disabled')).toBe('')
    expect(trigger.getAttribute('aria-disabled')).toBe('true')

    fireEvent.click(screen.getByText('enable'))
    flush()
    expect(trigger.hasAttribute('data-disabled')).toBe(false)
    expect(trigger.hasAttribute('aria-disabled')).toBe(false)
  })

  it('opens a horizontal menu with ArrowDown', () => {
    render(() => (
      <NavigationMenu.Root orientation="horizontal">
        <NavigationMenu.List>
          <NavigationMenu.Item value="overview">
            <NavigationMenu.Trigger>Overview</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#">Quick Start</NavigationMenu.Link>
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

    const trigger = screen.getByRole('button', { name: 'Overview' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    flush()

    expect(screen.getByRole('link', { name: 'Quick Start' })).toBeTruthy()
  })

  it('opens a vertical menu with ArrowRight in LTR mode', () => {
    render(() => (
      <NavigationMenu.Root orientation="vertical">
        <NavigationMenu.List>
          <NavigationMenu.Item value="overview">
            <NavigationMenu.Trigger>Overview</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#">Quick Start</NavigationMenu.Link>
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

    const trigger = screen.getByRole('button', { name: 'Overview' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowRight' })
    flush()

    expect(screen.getByRole('link', { name: 'Quick Start' })).toBeTruthy()
  })

  it('opens a vertical menu with the mirrored arrow key in RTL mode', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <NavigationMenu.Root orientation="vertical">
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Overview</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#">Quick Start</NavigationMenu.Link>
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
      </DirectionProvider>
    ))

    const trigger = screen.getByRole('button', { name: 'Overview' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowLeft' })
    flush()

    expect(screen.getByRole('link', { name: 'Quick Start' })).toBeTruthy()
  })

  it('supports nativeButton={false} with custom render element and Enter/Space activation', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="a">
            <NavigationMenu.Trigger
              render={(p) => <span {...p} />}
              nativeButton={false}
              data-testid="custom-trigger"
            >
              Custom
            </NavigationMenu.Trigger>
            <NavigationMenu.Content data-testid="content">Panel</NavigationMenu.Content>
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

    const trigger = screen.getByTestId('custom-trigger')
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger.getAttribute('role')).toBe('button')
    fireEvent.keyDown(trigger, { key: 'Enter' })
    flush()
    expect(screen.getByTestId('content')).toBeTruthy()

    fireEvent.keyDown(trigger, { key: ' ' })
    fireEvent.keyUp(trigger, { key: ' ' })
    flush()
    expect(screen.queryByTestId('content')).toBeNull()
  })

  it('supports class and style callbacks receiving NavigationMenuTriggerState', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="a">
            <NavigationMenu.Trigger
              data-testid="trigger"
              class={(state) => (state.open ? 'trig-open' : 'trig-closed')}
              style={(state) => ({ opacity: state.open ? '1' : '0.8' })}
            >
              Item A
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>Panel A</NavigationMenu.Content>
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

    const trigger = screen.getByTestId('trigger')
    expect(trigger.classList.contains('trig-closed')).toBe(true)
    expect(trigger.style.opacity).toBe('0.8')

    fireEvent.click(trigger)
    flush()
    expect(trigger.classList.contains('trig-open')).toBe(true)
    expect(trigger.style.opacity).toBe('1')
  })

  it('forwards ref and composes user onClick handler', () => {
    let triggerEl: HTMLButtonElement | undefined
    const onClick = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="a">
            <NavigationMenu.Trigger
              data-testid="trigger"
              onClick={onClick}
              ref={(el) => {
                triggerEl = el
              }}
            >
              Item A
            </NavigationMenu.Trigger>
            <NavigationMenu.Content data-testid="content">Panel A</NavigationMenu.Content>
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

    const trigger = screen.getByTestId('trigger')
    expect(triggerEl).toBe(trigger)
    fireEvent.click(trigger)
    flush()
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('content')).toBeTruthy()
  })

  it('closes the menu when focus blurs from trigger to an outside element', () => {
    render(() => (
      <div>
        <NavigationMenu.Root defaultValue="a">
          <NavigationMenu.List>
            <NavigationMenu.Item value="a">
              <NavigationMenu.Trigger data-testid="trigger">Item A</NavigationMenu.Trigger>
              <NavigationMenu.Content data-testid="content">Panel A</NavigationMenu.Content>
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

    const trigger = screen.getByTestId('trigger')
    const outside = screen.getByTestId('outside')
    fireEvent.focus(trigger)
    fireEvent.blur(trigger, { relatedTarget: outside })
    flush()
    expect(screen.queryByTestId('content')).toBeNull()
  })

  it('restores pointer-events and switches smoothly on horizontal hover between triggers', () => {
    render(() => (
      <NavigationMenu.Root delay={0} closeDelay={50}>
        <NavigationMenu.List data-testid="list">
          <NavigationMenu.Item value="overview">
            <NavigationMenu.Trigger data-testid="t1">Overview</NavigationMenu.Trigger>
            <NavigationMenu.Content data-testid="c1">Overview Panel</NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="handbook">
            <NavigationMenu.Trigger data-testid="t2">Handbook</NavigationMenu.Trigger>
            <NavigationMenu.Content data-testid="c2">Handbook Panel</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner data-testid="positioner">
            <NavigationMenu.Popup>
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    const list = screen.getByTestId('list')
    const t1 = screen.getByTestId('t1')
    const t2 = screen.getByTestId('t2')
    t1.getBoundingClientRect = () => new DOMRect(0, 0, 100, 32)
    t2.getBoundingClientRect = () => new DOMRect(100, 0, 100, 32)

    fireEvent.mouseEnter(t1, { clientX: 50, clientY: 16 })
    flush()
    expect(screen.getByTestId('c1')).toBeTruthy()
    const pos = screen.getByTestId('positioner')
    pos.getBoundingClientRect = () => new DOMRect(0, 42, 400, 200)

    // Leave horizontally across t1 toward t2: safe polygon should release pointer-events on list
    fireEvent.mouseLeave(t1, { clientX: 101, clientY: 16 })
    fireEvent.mouseMove(document, { clientX: 120, clientY: 16 })
    expect(list.style.pointerEvents).toBe('')

    // Hovering t2 via mousemove switches active item without closing
    fireEvent.mouseMove(t2, { clientX: 125, clientY: 16 })
    flush()
    expect(screen.getByTestId('c2')).toBeTruthy()
    expect(t2.getAttribute('aria-expanded')).toBe('true')
  })
})
