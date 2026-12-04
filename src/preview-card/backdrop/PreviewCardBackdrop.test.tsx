import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Backdrop />', () => {
  it('sets pointer-events: none and exposes open/closed transition data attributes', () => {
    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#" delay={0} closeDelay={0}>
          Open
        </PreviewCard.Trigger>
        <PreviewCard.Portal keepMounted>
          <PreviewCard.Backdrop data-testid="backdrop" />
          <PreviewCard.Positioner>
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.style.pointerEvents).toBe('none')
    expect(backdrop.hasAttribute('hidden')).toBe(true)
    expect(backdrop.hasAttribute('data-closed')).toBe(true)

    fireEvent.mouseEnter(screen.getByText('Open'))

    expect(backdrop.hasAttribute('hidden')).toBe(false)
    expect(backdrop.hasAttribute('data-open')).toBe(true)
    expect(backdrop.style.pointerEvents).toBe('none')
  })
})
