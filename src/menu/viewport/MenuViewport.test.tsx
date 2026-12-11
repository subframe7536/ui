import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.Viewport />', () => {
  it('renders children inside a data-current wrapper', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Viewport data-testid="viewport">
                <Menu.Item>Inside Viewport</Menu.Item>
              </Menu.Viewport>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.querySelector('[data-current]')).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Inside Viewport' })).toBeTruthy()
  })

  it('renders previous content and activation direction when switching detached triggers', () => {
    const handle = Menu.createHandle<string>()

    render(() => (
      <>
        <Menu.Trigger handle={handle} payload="Left">
          Left
        </Menu.Trigger>
        <Menu.Trigger handle={handle} payload="Right">
          Right
        </Menu.Trigger>
        <Menu.Root handle={handle} modal={false}>
          {(ctx) => (
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Viewport data-testid="viewport">
                    <Menu.Item>{ctx.payload}</Menu.Item>
                  </Menu.Viewport>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </Menu.Root>
      </>
    ))

    const leftBtn = screen.getByRole('button', { name: 'Left' })
    const rightBtn = screen.getByRole('button', { name: 'Right' })
    leftBtn.getBoundingClientRect = () => new DOMRect(10, 100, 50, 30)
    rightBtn.getBoundingClientRect = () => new DOMRect(200, 100, 50, 30)

    fireEvent.click(leftBtn)
    const viewport = screen.getByTestId('viewport')
    expect(viewport.querySelector('[data-current]')?.textContent).toBe('Left')
    expect(viewport.querySelector('[data-previous]')).toBeNull()
    expect(viewport.hasAttribute('data-transitioning')).toBe(false)
    expect(viewport.hasAttribute('data-activation-direction')).toBe(false)

    fireEvent.click(rightBtn)
    expect(viewport.querySelector('[data-current]')?.textContent).toBe('Right')
    expect(viewport.querySelector('[data-previous]')?.textContent).toBe('Left')
    expect(viewport.hasAttribute('data-transitioning')).toBe(true)
    expect(viewport.getAttribute('data-activation-direction')).toBe('right ')
  })
})
