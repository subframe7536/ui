import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.RadioItemIndicator />', () => {
  it('renders only for the selected radio item unless keepMounted is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="one">
                <Menu.RadioItem value="one">
                  <Menu.RadioItemIndicator data-testid="ind-one">•</Menu.RadioItemIndicator>
                  One
                </Menu.RadioItem>
                <Menu.RadioItem value="two">
                  <Menu.RadioItemIndicator data-testid="ind-two">•</Menu.RadioItemIndicator>
                  Two
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByTestId('ind-one').getAttribute('data-checked')).toBe('')
    expect(screen.queryByTestId('ind-two')).toBeNull()

    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Two' }))
    expect(screen.queryByTestId('ind-one')).toBeNull()
    expect(screen.getByTestId('ind-two').getAttribute('data-checked')).toBe('')
  })
})
