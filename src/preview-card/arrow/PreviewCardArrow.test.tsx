import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Arrow />', () => {
  it('renders aria-hidden="true" with side, align, and open attributes', () => {
    render(() => (
      <PreviewCard.Root open>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner side="top" align="center">
            <PreviewCard.Popup>
              <PreviewCard.Arrow data-testid="arrow" />
              Content
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    const arrow = screen.getByTestId('arrow')
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.hasAttribute('data-open')).toBe(true)
    expect(arrow.getAttribute('data-side')).toBe('top')
    expect(arrow.getAttribute('data-align')).toBe('center')
    expect(arrow.style.position).toBe('absolute')
  })
})
