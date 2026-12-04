import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Tooltip } from '../index'

describe('<Tooltip.Viewport />', () => {
  it('wraps children in a [data-current] container and mirrors data-instant', () => {
    render(() => (
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>
              <Tooltip.Viewport data-testid="viewport">Hello</Tooltip.Viewport>
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    fireEvent.focus(screen.getByRole('button', { name: 'Trigger' }))
    const viewport = screen.getByTestId('viewport')
    expect(viewport.getAttribute('data-instant')).toBe('focus')
    const current = viewport.querySelector('[data-current]')
    expect(current).not.toBeNull()
    expect(current?.textContent).toBe('Hello')
  })

  it('computes data-activation-direction when switching between triggers', () => {
    const handle = Tooltip.createHandle<string>()

    render(() => (
      <>
        <Tooltip.Trigger handle={handle} id="left-trigger" delay={0} payload="Left">
          Left
        </Tooltip.Trigger>
        <Tooltip.Trigger handle={handle} id="right-trigger" delay={0} payload="Right">
          Right
        </Tooltip.Trigger>
        <Tooltip.Root handle={handle}>
          {(ctx) => (
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>
                  <Tooltip.Viewport data-testid="viewport">{ctx.payload}</Tooltip.Viewport>
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </>
    ))

    const leftBtn = screen.getByRole('button', { name: 'Left' })
    const rightBtn = screen.getByRole('button', { name: 'Right' })
    leftBtn.getBoundingClientRect = () => new DOMRect(10, 100, 50, 30)
    rightBtn.getBoundingClientRect = () => new DOMRect(200, 100, 50, 30)

    fireEvent.mouseEnter(leftBtn)
    const viewport = screen.getByTestId('viewport')
    expect(viewport?.textContent).toBe('Left')

    fireEvent.mouseEnter(rightBtn)
    expect(viewport?.textContent).toBe('Right')
    expect(viewport.getAttribute('data-activation-direction')).toBe('right')

    fireEvent.mouseEnter(leftBtn)
    expect(viewport.getAttribute('data-activation-direction')).toBe('left')
  })

  it('throws when rendered outside Tooltip.Positioner', () => {
    const spyErr = vi.spyOn(console, 'error').mockImplementation(() => {})
    const spyWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      expect(() =>
        render(() => (
          <Tooltip.Root defaultOpen>
            <Tooltip.Viewport>Content</Tooltip.Viewport>
          </Tooltip.Root>
        )),
      ).toThrow(
        'Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.',
      )
    } finally {
      spyErr.mockRestore()
      spyWarn.mockRestore()
    }
  })

  it('supports function class and render prop', () => {
    render(() => (
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Trigger</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>
              <Tooltip.Viewport
                class={(s) => (s.transitioning ? 'vp-transitioning' : 'vp-idle')}
                render={(props) => <section {...props} data-testid="viewport" />}
              >
                Content
              </Tooltip.Viewport>
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.tagName).toBe('SECTION')
    expect(viewport.classList.contains('vp-idle')).toBe(true)
  })
})
