import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { PreviewCard } from '../index'

describe('<PreviewCard.Portal />', () => {
  it('mounts children into a custom container and supports keepMounted', () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    try {
      render(() => (
        <PreviewCard.Root>
          <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
          <PreviewCard.Portal container={container} keepMounted>
            <PreviewCard.Positioner data-testid="positioner">
              <PreviewCard.Popup data-testid="popup">Content</PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      ))

      const positioner = screen.getByTestId('positioner')
      expect(container.contains(positioner)).toBe(true)
      expect(positioner.hasAttribute('hidden')).toBe(true)
    } finally {
      container.remove()
    }
  })

  it('unmounts portal contents when closed and keepMounted is false', () => {
    render(() => (
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#">Link</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner data-testid="positioner">
            <PreviewCard.Popup>Content</PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>
    ))

    expect(screen.queryByTestId('positioner')).toBeNull()
  })
})
