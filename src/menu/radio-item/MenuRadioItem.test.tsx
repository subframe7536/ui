import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.RadioItem />', () => {
  it('sets data-checked/data-unchecked and supports closeOnClick', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="small">
                <Menu.RadioItem value="small">Small</Menu.RadioItem>
                <Menu.RadioItem value="large" closeOnClick>
                  Large
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const small = screen.getByRole('menuitemradio', { name: 'Small' })
    const large = screen.getByRole('menuitemradio', { name: 'Large' })
    expect(small.getAttribute('data-checked')).toBe('')
    expect(large.getAttribute('data-unchecked')).toBe('')

    fireEvent.click(large)
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
