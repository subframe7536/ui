import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Popup />', () => {
  it('renders a nav element with data-open, side, and align attributes', () => {
    let popupRef: HTMLElement | undefined
    render(() => (
      <NavigationMenu.Root value="test">
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner side="bottom" align="center">
            <NavigationMenu.Popup
              data-testid="popup"
              ref={(el) => {
                popupRef = el
              }}
              class={(state) => (state.open ? 'popup-open' : 'popup-closed')}
            />
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.tagName).toBe('NAV')
    expect(popupRef).toBe(popup)
    expect(popup.getAttribute('tabindex')).toBe('-1')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.getAttribute('data-side')).toBe('bottom')
    expect(popup.getAttribute('data-align')).toBe('center')
    expect(popup.className).toContain('popup-open')
  })
})
