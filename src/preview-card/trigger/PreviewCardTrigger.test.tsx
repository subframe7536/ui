import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Trigger />', () => {
  it('renders an anchor element by default and supports ref, class, style, and render prop', () => {
    let refEl: HTMLAnchorElement | undefined

    render(() => (
      <PreviewCard.Root open>
        <PreviewCard.Trigger
          href="https://example.com"
          ref={(el) => {
            refEl = el
          }}
          class={(state) => (state.open ? 'is-open' : 'is-closed')}
          style={(state) => ({ opacity: state.open ? '1' : '0.5' })}
        >
          Docs
        </PreviewCard.Trigger>
      </PreviewCard.Root>
    ))

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(refEl).toBeInstanceOf(HTMLAnchorElement)
    expect(refEl).toBe(link)
    expect(link.classList.contains('is-open')).toBe(true)
    expect(link.style.opacity).toBe('1')
    expect(link.hasAttribute('data-popup-open')).toBe(true)
    expect(link.hasAttribute('aria-expanded')).toBe(false)
  })

  it('supports custom render function and string tag', () => {
    render(() => (
      <PreviewCard.Root open>
        <PreviewCard.Trigger
          render={(props, state) => (
            <span {...props} data-testid="custom-trigger" data-state-open={String(state.open)}>
              Custom
            </span>
          )}
        />
      </PreviewCard.Root>
    ))

    const el = screen.getByTestId('custom-trigger')
    expect(el.tagName).toBe('SPAN')
    expect(el.getAttribute('data-state-open')).toBe('true')
  })

  it('throws without PreviewCard.Root or a handle', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    try {
      expect(() => render(() => <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>)).toThrow(
        'Base UI: <PreviewCard.Trigger> must be either used within a <PreviewCard.Root> component or provided with a handle.',
      )
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })

  it('stays closed when focus returns to the trigger after leaving the window', () => {
    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#" delay={0} closeDelay={0}>
          Trigger
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup data-testid="popup">Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const trigger = screen.getByRole('link', { name: 'Trigger' })
    trigger.focus()
    fireEvent.focus(trigger)
    expect(screen.queryByTestId('popup')).not.toBeNull()

    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(screen.queryByTestId('popup')).toBeNull()

    // Simulate leaving the browser window while trigger remains activeElement, then returning.
    fireEvent.blur(window)
    fireEvent.focus(window)
    fireEvent.focus(trigger)

    expect(screen.queryByTestId('popup')).toBeNull()
  })
})
