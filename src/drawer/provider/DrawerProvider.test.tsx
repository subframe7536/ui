import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { Drawer } from '../index'

afterEach(cleanup)

describe('Drawer.Provider, Drawer.Indent, and Drawer.IndentBackground', () => {
  it('sets data-active on Indent and IndentBackground while any drawer is open', () => {
    render(() => (
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="indent-bg" />
        <Drawer.Indent data-testid="indent">
          <Drawer.Root>
            <Drawer.Trigger>Open One</Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Viewport>
                <Drawer.Popup>
                  Drawer One
                  <Drawer.Close>Close One</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </Drawer.Root>
          <Drawer.Root>
            <Drawer.Trigger>Open Two</Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Viewport>
                <Drawer.Popup>
                  Drawer Two
                  <Drawer.Close>Close Two</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </Drawer.Root>
        </Drawer.Indent>
      </Drawer.Provider>
    ))

    const indent = screen.getByTestId('indent')
    const indentBg = screen.getByTestId('indent-bg')

    expect(indent.hasAttribute('data-inactive')).toBe(true)
    expect(indent.hasAttribute('data-active')).toBe(false)
    expect(indentBg.hasAttribute('data-inactive')).toBe(true)
    expect(indentBg.hasAttribute('data-active')).toBe(false)
    expect(indent.style.getPropertyValue('--drawer-swipe-progress')).toBe('0')

    fireEvent.click(screen.getByRole('button', { name: 'Open One' }))
    expect(indent.hasAttribute('data-active')).toBe(true)
    expect(indent.hasAttribute('data-inactive')).toBe(false)
    expect(indentBg.hasAttribute('data-active')).toBe(true)
    expect(indentBg.hasAttribute('data-inactive')).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Open Two', hidden: true }))
    expect(indent.hasAttribute('data-active')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Close Two' }))
    expect(indent.hasAttribute('data-active')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Close One' }))
    expect(indent.hasAttribute('data-active')).toBe(false)
    expect(indent.hasAttribute('data-inactive')).toBe(true)
    expect(indentBg.hasAttribute('data-active')).toBe(false)
    expect(indentBg.hasAttribute('data-inactive')).toBe(true)
  })

  it('allows Indent and IndentBackground to render without a Provider', () => {
    render(() => (
      <>
        <Drawer.IndentBackground data-testid="indent-bg" />
        <Drawer.Indent data-testid="indent">Main UI</Drawer.Indent>
      </>
    ))

    const indent = screen.getByTestId('indent')
    const indentBg = screen.getByTestId('indent-bg')
    expect(indent.hasAttribute('data-inactive')).toBe(true)
    expect(indentBg.hasAttribute('data-inactive')).toBe(true)
  })
})
