import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('<Menu.RadioItemIndicator />', () => {
  it('throws when rendered outside Menu.RadioItem', () => {
    expect(() => {
      render(() => <Menu.RadioItemIndicator />)
    }).toThrow(/MenuRadioItemContext is missing/)
  })

  it('mounts only for the selected radio item and unmounts when deselected', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="a">
                <Menu.RadioItem value="a">
                  <Menu.RadioItemIndicator data-testid="ind-a">●</Menu.RadioItemIndicator>A
                </Menu.RadioItem>
                <Menu.RadioItem value="b">
                  <Menu.RadioItemIndicator data-testid="ind-b">●</Menu.RadioItemIndicator>B
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByTestId('ind-a').getAttribute('data-checked')).toBe('')
    expect(screen.getByTestId('ind-a').getAttribute('aria-hidden')).toBe('true')
    expect(screen.queryByTestId('ind-b')).toBeNull()

    fireEvent.click(screen.getByRole('menuitemradio', { name: 'B' }))
    expect(screen.queryByTestId('ind-a')).toBeNull()
    expect(screen.getByTestId('ind-b').getAttribute('data-checked')).toBe('')
  })

  it('stays mounted with data-unchecked when keepMounted is true', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="a">
                <Menu.RadioItem value="a">A</Menu.RadioItem>
                <Menu.RadioItem value="b">
                  <Menu.RadioItemIndicator keepMounted data-testid="ind-b">
                    ●
                  </Menu.RadioItemIndicator>
                  B
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const indB = screen.getByTestId('ind-b')
    expect(indB.getAttribute('data-unchecked')).toBe('')
    expect(indB.hasAttribute('data-checked')).toBe(false)

    fireEvent.click(screen.getByRole('menuitemradio', { name: 'B' }))
    expect(indB.getAttribute('data-checked')).toBe('')
    expect(indB.hasAttribute('data-unchecked')).toBe(false)
  })

  it('tracks controlled RadioGroup value changes and disabled state', () => {
    const [value, setValue] = createSignal('a')
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup value={value()} disabled>
                <Menu.RadioItem value="a">
                  <Menu.RadioItemIndicator data-testid="ind-a">●</Menu.RadioItemIndicator>A
                </Menu.RadioItem>
                <Menu.RadioItem value="b">B</Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const indA = screen.getByTestId('ind-a')
    expect(indA.getAttribute('data-disabled')).toBe('')
    expect(indA.getAttribute('data-checked')).toBe('')

    setValue('b')
    flush()
    expect(screen.queryByTestId('ind-a')).toBeNull()
  })

  it('supports custom render prop and function class callback', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="a">
                <Menu.RadioItem value="a">
                  <Menu.RadioItemIndicator
                    data-testid="ind"
                    render={(p) => <em {...p} />}
                    class={(s) => (s.checked ? 'radio-on' : 'radio-off')}
                  >
                    ●
                  </Menu.RadioItemIndicator>
                  A
                </Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const ind = screen.getByTestId('ind')
    expect(ind.tagName).toBe('EM')
    expect(ind.className).toBe('radio-on')
  })
})
