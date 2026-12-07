import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.CheckboxItemIndicator />', () => {
  it('throws when rendered outside Menu.CheckboxItem', () => {
    expect(() => {
      render(() => <Menu.CheckboxItemIndicator />)
    }).toThrow(/MenuCheckboxItemContext is missing/)
  })

  it('mounts only when checked by default and unmounts when unchecked', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem defaultChecked={false}>
                <Menu.CheckboxItemIndicator data-testid="indicator">✓</Menu.CheckboxItemIndicator>
                Option
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.queryByTestId('indicator')).toBeNull()

    const item = screen.getByRole('menuitemcheckbox')
    fireEvent.click(item)
    const indicator = screen.getByTestId('indicator')
    expect(indicator.getAttribute('aria-hidden')).toBe('true')
    expect(indicator.getAttribute('data-checked')).toBe('')

    fireEvent.click(item)
    expect(screen.queryByTestId('indicator')).toBeNull()
  })

  it('stays mounted with data-unchecked when keepMounted is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem defaultChecked={false}>
                <Menu.CheckboxItemIndicator keepMounted data-testid="indicator">
                  ✓
                </Menu.CheckboxItemIndicator>
                Option
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.getAttribute('data-unchecked')).toBe('')
    expect(indicator.hasAttribute('data-checked')).toBe(false)

    fireEvent.click(screen.getByRole('menuitemcheckbox'))
    expect(indicator.getAttribute('data-checked')).toBe('')
    expect(indicator.hasAttribute('data-unchecked')).toBe(false)
  })

  it('tracks controlled checked changes and disabled state attributes', () => {
    const [checked, setChecked] = createSignal(true)
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem checked={checked()} disabled>
                <Menu.CheckboxItemIndicator data-testid="indicator">✓</Menu.CheckboxItemIndicator>
                Option
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.getAttribute('data-checked')).toBe('')
    expect(indicator.getAttribute('data-disabled')).toBe('')

    setChecked(false)
    flush()
    expect(screen.queryByTestId('indicator')).toBeNull()
  })

  it('supports render prop and function class/style callbacks', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem defaultChecked>
                <Menu.CheckboxItemIndicator
                  data-testid="indicator"
                  render={(p) => <i {...p} />}
                  class={(s) => (s.checked ? 'chk' : 'unchk')}
                >
                  ✓
                </Menu.CheckboxItemIndicator>
                Option
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('I')
    expect(indicator.className).toBe('chk')
  })
})
