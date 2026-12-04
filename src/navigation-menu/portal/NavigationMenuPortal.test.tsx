import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Portal />', () => {
  it('portals children when open and unmounts when closed unless keepMounted', () => {
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.Portal>
          <div data-testid="not-kept">Hidden</div>
        </NavigationMenu.Portal>
        <NavigationMenu.Portal keepMounted>
          <div data-testid="kept">Kept</div>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    ))

    expect(screen.queryByTestId('not-kept')).toBeNull()
    expect(screen.getByTestId('kept')).toBeTruthy()
  })

  it('mounts into a custom container element', () => {
    const customContainer = document.createElement('div')
    document.body.appendChild(customContainer)
    try {
      render(() => (
        <NavigationMenu.Root value="item-1">
          <NavigationMenu.Portal container={customContainer}>
            <div data-testid="custom-portaled">Inside custom</div>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      ))

      const node = screen.getByTestId('custom-portaled')
      expect(customContainer.contains(node)).toBe(true)
    } finally {
      customContainer.remove()
    }
  })
})
