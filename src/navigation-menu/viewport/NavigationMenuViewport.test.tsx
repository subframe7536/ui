import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Viewport />', () => {
  it('renders a div element and forwards ref', () => {
    let viewportRef: HTMLDivElement | undefined
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.Viewport
          data-testid="viewport"
          ref={(el) => {
            viewportRef = el
          }}
        />
      </NavigationMenu.Root>
    ))

    const viewport = screen.getByTestId('viewport')
    expect(viewport).toBeInstanceOf(HTMLDivElement)
    expect(viewportRef).toBe(viewport)
  })
})
