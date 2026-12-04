import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Backdrop />', () => {
  it('renders a presentation div with transition data attributes', () => {
    let backdropRef: HTMLDivElement | undefined
    render(() => (
      <NavigationMenu.Root defaultValue="item-1">
        <NavigationMenu.Backdrop
          data-testid="backdrop"
          ref={(el) => {
            backdropRef = el
          }}
          class={(state) => (state.open ? 'backdrop-open' : 'backdrop-closed')}
        />
      </NavigationMenu.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop).toBeInstanceOf(HTMLDivElement)
    expect(backdropRef).toBe(backdrop)
    expect(backdrop.getAttribute('role')).toBe('presentation')
    expect(backdrop.hasAttribute('data-open')).toBe(true)
    expect(backdrop.hasAttribute('hidden')).toBe(false)
    expect(backdrop.className).toContain('backdrop-open')
  })

  it('marks backdrop hidden and data-closed when closed', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.Backdrop data-testid="backdrop" />
      </NavigationMenu.Root>
    ))

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.hasAttribute('hidden')).toBe(true)
    expect(backdrop.hasAttribute('data-closed')).toBe(true)
    expect(backdrop.hasAttribute('data-open')).toBe(false)
  })
})
