import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.CheckboxItemIndicator />', () => {
  it('mounts only when checked unless keepMounted is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem>
                <Menu.CheckboxItemIndicator data-testid="ind">✓</Menu.CheckboxItemIndicator>
                Toggle
              </Menu.CheckboxItem>
              <Menu.CheckboxItem>
                <Menu.CheckboxItemIndicator keepMounted data-testid="kept">
                  ✓
                </Menu.CheckboxItemIndicator>
                Kept
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.queryByTestId('ind')).toBeNull()
    expect(screen.getByTestId('kept').getAttribute('data-unchecked')).toBe('')

    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Toggle' }))
    expect(screen.getByTestId('ind').getAttribute('data-checked')).toBe('')
    expect(screen.getByTestId('ind').getAttribute('aria-hidden')).toBe('true')
  })
})
