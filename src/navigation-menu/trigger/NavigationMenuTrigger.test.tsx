import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { NavigationMenu } from '../index'

describe('<NavigationMenu.Trigger />', () => {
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
    expect(trigger.hasAttribute('data-disabled')).toBe(false)
    expect(trigger.hasAttribute('aria-disabled')).toBe(false)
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

    expect(screen.getByRole('link', { name: 'Quick Start' })).toBeTruthy()
  })

  it('supports nativeButton={false} with custom render element', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="a">
            <NavigationMenu.Trigger render="span" nativeButton={false} data-testid="custom-trigger">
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
    expect(screen.getByTestId('content')).toBeTruthy()
  })
})
