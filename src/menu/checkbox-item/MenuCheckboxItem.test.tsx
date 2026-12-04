import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.CheckboxItem />', () => {
  it('toggles checked state, sets ARIA and data attributes, and stays open by default', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem defaultChecked={false} onCheckedChange={onCheckedChange}>
                Show Grid
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const item = screen.getByRole('menuitemcheckbox', { name: 'Show Grid' })
    expect(item.getAttribute('aria-checked')).toBe('false')
    expect(item.getAttribute('data-unchecked')).toBe('')

    fireEvent.click(item)
    expect(item.getAttribute('aria-checked')).toBe('true')
    expect(item.getAttribute('data-checked')).toBe('')
    expect(onCheckedChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'item-press' }),
    )
    expect(screen.getByRole('menu')).toBeTruthy()
  })
})
