import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Positioner />', () => {
  it('renders with role="presentation" and side/align/open data attributes', () => {
    render(() => (
      <PreviewCard.Root open>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner" side="top" align="start">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('role')).toBe('presentation')
    expect(positioner.hasAttribute('data-open')).toBe(true)
    expect(positioner.getAttribute('data-side')).toBe('top')
    expect(positioner.getAttribute('data-align')).toBe('start')
    expect(positioner.style.getPropertyValue('--positioner-width')).toBeTruthy()
    expect(positioner.style.getPropertyValue('--positioner-height')).toBeTruthy()
  })

  it('defaults to side="bottom" and align="center"', () => {
    render(() => (
      <PreviewCard.Root open>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const positioner = screen.getByTestId('positioner')
    expect(positioner.getAttribute('data-side')).toBe('bottom')
    expect(positioner.getAttribute('data-align')).toBe('center')
  })

  it('throws a descriptive error when rendered outside <PreviewCard.Portal>', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    try {
      expect(() =>
        render(() => (
          <PreviewCard.Root open>
            <PreviewCard.Positioner />
          </PreviewCard.Root>
        )),
      ).toThrow('Base UI: <PreviewCard.Portal> is missing.')
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })
})
