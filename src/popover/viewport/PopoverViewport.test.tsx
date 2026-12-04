import { cleanup, render, screen } from '@solidjs/testing-library'
import { Errored } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Popover } from '../index'

afterEach(cleanup)

describe('<Popover.Viewport />', () => {
  it('renders a div wrapping children in a data-current container', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Trigger>Trigger</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Viewport data-testid="viewport">
                <span>Viewport Content</span>
              </Popover.Viewport>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.tagName).toBe('DIV')
    const current = viewport.querySelector('[data-current]')
    expect(current).not.toBeNull()
    expect(current?.textContent).toBe('Viewport Content')
  })

  it('supports function class and style props receiving viewport state', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Viewport
                data-testid="viewport"
                class={(state) => (state.transitioning ? 'vp-transitioning' : 'vp-idle')}
                style={(state) => ({ opacity: state.transitioning ? '0.5' : '1' })}
              >
                Body
              </Popover.Viewport>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport.className).toBe('vp-idle')
    expect(viewport.style.opacity).toBe('1')
  })

  it('supports render prop as string tag and function', () => {
    render(() => (
      <Popover.Root open>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Viewport data-testid="vp-tag" render="section">
                Tag Body
              </Popover.Viewport>
              <Popover.Viewport
                data-testid="vp-fn"
                render={(props, state) => (
                  <article {...props} data-transitioning={String(state.transitioning)} />
                )}
              >
                Fn Body
              </Popover.Viewport>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    ))

    const vpTag = screen.getByTestId('vp-tag')
    expect(vpTag.tagName).toBe('SECTION')
    expect(vpTag.querySelector('[data-current]')?.textContent).toBe('Tag Body')

    const vpFn = screen.getByTestId('vp-fn')
    expect(vpFn.tagName).toBe('ARTICLE')
    expect(vpFn.getAttribute('data-transitioning')).toBe('false')
    expect(vpFn.querySelector('[data-current]')?.textContent).toBe('Fn Body')
  })

  it('throws when rendered outside Popover.Root or Popover.Positioner', () => {
    expect(() => render(() => <Popover.Viewport>Orphan</Popover.Viewport>)).toThrow(
      /usePopoverContext must be used/,
    )

    let caught: unknown
    render(() => (
      <Popover.Root open>
        <Errored
          fallback={(err) => {
            caught = err()
            return null
          }}
        >
          <Popover.Viewport>No Positioner</Popover.Viewport>
        </Errored>
      </Popover.Root>
    ))
    expect(caught).toBeInstanceOf(Error)
  })
})
