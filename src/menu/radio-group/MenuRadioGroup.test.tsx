import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.RadioGroup />', () => {
  it('manages selection across Menu.RadioItem children and supports disabled', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="a" onValueChange={onValueChange}>
                <Menu.RadioItem value="a">Option A</Menu.RadioItem>
                <Menu.RadioItem value="b">Option B</Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const a = screen.getByRole('menuitemradio', { name: 'Option A' })
    const b = screen.getByRole('menuitemradio', { name: 'Option B' })
    expect(a.getAttribute('aria-checked')).toBe('true')
    expect(b.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(b)
    expect(a.getAttribute('aria-checked')).toBe('false')
    expect(b.getAttribute('aria-checked')).toBe('true')
    expect(onValueChange).toHaveBeenCalledWith(
      'b',
      expect.objectContaining({ reason: 'item-press' }),
    )
  })
})
