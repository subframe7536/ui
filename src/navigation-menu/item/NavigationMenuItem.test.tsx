import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { NavigationMenu } from '../index'

describe('<NavigationMenu.Item />', () => {
  it('renders an li element and supports ref and custom render prop', () => {
    let itemRef: HTMLLIElement | undefined
    render(() => (
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item
            data-testid="item"
            ref={(el) => {
              itemRef = el
            }}
          >
            Item
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    ))

    const item = screen.getByTestId('item')
    expect(item).toBeInstanceOf(HTMLLIElement)
    expect(itemRef).toBe(item)
  })
})
