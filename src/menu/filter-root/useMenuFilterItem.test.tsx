import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Menu } from '../index'

describe('filterable menu items', () => {
  it('filters Menu.Item by text content', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'ban' },
    })
    expect(screen.queryByRole('menuitem', { name: 'Apple' })).toBeNull()
    expect(screen.getByRole('menuitem', { name: 'Banana' })).toBeTruthy()
  })

  it('uses label prop over textContent when filtering Menu.Item', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item label="Tropical Fruit">Mango</Menu.Item>
                  <Menu.Item>Apple</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'tropical' },
    })
    expect(screen.getByRole('menuitem', { name: 'Mango' })).toBeTruthy()
    expect(screen.queryByRole('menuitem', { name: 'Apple' })).toBeNull()
  })

  it('filters Menu.CheckboxItem by text and label', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.CheckboxItem>Show Grid</Menu.CheckboxItem>
                  <Menu.CheckboxItem label="Rulers">Guides</Menu.CheckboxItem>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'rul' },
    })
    expect(screen.queryByRole('menuitemcheckbox', { name: 'Show Grid' })).toBeNull()
    expect(screen.getByRole('menuitemcheckbox', { name: 'Guides' })).toBeTruthy()
  })

  it('filters Menu.RadioItem by text and label', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.RadioGroup defaultValue="sm">
                    <Menu.RadioItem value="sm">Small</Menu.RadioItem>
                    <Menu.RadioItem value="lg" label="Extra Large">
                      Large
                    </Menu.RadioItem>
                  </Menu.RadioGroup>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'extra' },
    })
    expect(screen.queryByRole('menuitemradio', { name: 'Small' })).toBeNull()
    expect(screen.getByRole('menuitemradio', { name: 'Large' })).toBeTruthy()
  })

  it('filters Menu.LinkItem by text and label', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.LinkItem href="#docs">Documentation</Menu.LinkItem>
                  <Menu.LinkItem href="#api" label="Reference">
                    API
                  </Menu.LinkItem>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'ref' },
    })
    expect(screen.queryByRole('menuitem', { name: 'Documentation' })).toBeNull()
    expect(screen.getByRole('menuitem', { name: 'API' })).toBeTruthy()
  })

  it('sets hidden attribute on non-matching items while keeping them mounted', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item data-testid="apple">Apple</Menu.Item>
                  <Menu.Item data-testid="banana">Banana</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'ban' },
    })
    expect(screen.getByTestId('apple').hasAttribute('hidden')).toBe(true)
    expect(screen.getByTestId('banana').hasAttribute('hidden')).toBe(false)
  })

  it('keeps tabindex=-1 on items in virtualFocus (filterable) menus even when highlighted', () => {
    render(() => (
      <Menu.FilterProvider autoHighlight="always">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const apple = screen.getByRole('menuitem', { name: 'Apple' })
    expect(apple.getAttribute('data-highlighted')).toBe('')
    expect(apple.getAttribute('tabindex')).toBe('-1')
  })

  it('skips hidden filtered-out items during keyboard ArrowDown navigation', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Banana</Menu.Item>
                  <Menu.Item>Apricot</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.input(input, { target: { value: 'ap' } })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Apple' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Apricot' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('re-evaluates item visibility reactively when label prop changes', () => {
    const [label, setLabel] = createSignal('Alpha')
    render(() => (
      <Menu.FilterProvider defaultValue="bet">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item label={label()} data-testid="dyn">
                    Dynamic
                  </Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    expect(screen.getByTestId('dyn').hasAttribute('hidden')).toBe(true)
    setLabel('Beta')
    flush()
    expect(screen.getByTestId('dyn').hasAttribute('hidden')).toBe(false)
  })

  it('matches items case-insensitively and ignores diacritics by default', () => {
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Café</Menu.Item>
                  <Menu.Item>Tea</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    fireEvent.input(screen.getByRole('searchbox', { name: 'Search' }), {
      target: { value: 'cafe' },
    })
    expect(screen.getByRole('menuitem', { name: 'Café' })).toBeTruthy()
    expect(screen.queryByRole('menuitem', { name: 'Tea' })).toBeNull()
  })
})
