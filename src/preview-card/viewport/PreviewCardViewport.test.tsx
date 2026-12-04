import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Viewport />', () => {
  it('wraps content in [data-current] and computes data-activation-direction when switching triggers', () => {
    render(() => (
      <PreviewCard.Root>
        {(ctx) => (
          <>
            <PreviewCard.Trigger href="#" id="left" payload="Left" delay={0} closeDelay={0}>
              Left
            </PreviewCard.Trigger>
            <PreviewCard.Trigger href="#" id="right" payload="Right" delay={0} closeDelay={0}>
              Right
            </PreviewCard.Trigger>
            <PreviewCard.Portal>
              <PreviewCard.Positioner>
                <PreviewCard.Popup>
                  <PreviewCard.Viewport data-testid="viewport">
                    {String(ctx.payload)}
                  </PreviewCard.Viewport>
                </PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          </>
        )}
      </PreviewCard.Root>
    ))

    const leftTrigger = screen.getByRole('link', { name: 'Left' })
    const rightTrigger = screen.getByRole('link', { name: 'Right' })

    vi.spyOn(leftTrigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 50, 20))
    vi.spyOn(rightTrigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(120, 0, 50, 20))

    fireEvent.focus(leftTrigger)
    const viewport = screen.getByTestId('viewport')
    const current = viewport.querySelector('[data-current]')
    expect(current).not.toBeNull()
    expect(current?.textContent).toBe('Left')
    expect(viewport.getAttribute('data-instant')).toBe('focus')

    fireEvent.focus(rightTrigger)
    expect(viewport.querySelector('[data-current]')?.textContent).toBe('Right')
    expect(viewport.getAttribute('data-activation-direction')).toBe('right')
  })

  it('throws a descriptive error when rendered outside <PreviewCard.Positioner>', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    try {
      expect(() =>
        render(() => (
          <PreviewCard.Root open>
            <PreviewCard.Portal>
              <PreviewCard.Viewport />
            </PreviewCard.Portal>
          </PreviewCard.Root>
        )),
      ).toThrow(
        'Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.',
      )
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })
})
