import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.FilterProvider /> webkit / IME & input attributes', () => {
  it('sets WebKit-safe search attributes on Menu.Input (autocomplete, autocorrect, autocapitalize, inputmode, form)', () => {
    render(() => (
      <Menu.FilterProvider>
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

    const input = screen.getByRole('searchbox', { name: 'Search' })
    expect(input.getAttribute('autocomplete')).toBe('off')
    expect(input.getAttribute('autocorrect')).toBe('off')
    expect(input.getAttribute('autocapitalize')).toBe('none')
    expect(input.getAttribute('inputmode')).toBe('search')
    expect(input.getAttribute('form')).toBe('base-ui-filter-input-no-form')
  })

  it('defers query commit during IME composition until compositionEnd', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.FilterProvider onValueChange={onValueChange}>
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

    const input = screen.getByRole('searchbox', { name: 'Search' }) as HTMLInputElement
    fireEvent.compositionStart(input, { target: { value: '' } })
    fireEvent.input(input, { target: { value: 'ap' } })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByRole('menuitem', { name: 'Banana' })).toBeTruthy()

    input.value = 'app'
    fireEvent.compositionEnd(input, { target: { value: 'app' } })
    expect(onValueChange).toHaveBeenCalledWith(
      'app',
      expect.objectContaining({ reason: 'input-change' }),
    )
    expect(screen.queryByRole('menuitem', { name: 'Banana' })).toBeNull()
  })

  it('ignores stray compositionEnd when compositionStart did not occur', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.FilterProvider onValueChange={onValueChange}>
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

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.compositionEnd(input, { target: { value: 'a' } })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('keeps DOM focus on Menu.Input while navigating items with ArrowDown/ArrowUp', () => {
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

    const input = screen.getByRole('searchbox', { name: 'Search' })
    expect(document.activeElement).toBe(input)
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(input)
    expect(input.getAttribute('aria-activedescendant')).toBe(
      screen.getByRole('menuitem', { name: 'Apple' }).id,
    )
  })

  it('keeps DOM focus on Menu.Input while hovering items with mouse', () => {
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

    const input = screen.getByRole('searchbox', { name: 'Search' })
    const banana = screen.getByRole('menuitem', { name: 'Banana' })
    fireEvent.pointerMove(banana, { pointerType: 'mouse' })
    expect(document.activeElement).toBe(input)
    expect(banana.getAttribute('data-highlighted')).toBe('')
  })

  it('prevents mousedown default on Menu.Clear so input retains focus', () => {
    render(() => (
      <Menu.FilterProvider defaultValue="app">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.Clear data-testid="clear">X</Menu.Clear>
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const clear = screen.getByTestId('clear')
    const ev = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    clear.dispatchEvent(ev)
    expect(ev.defaultPrevented).toBe(true)
  })

  it('restores focus to Menu.Input after clicking Menu.Clear', () => {
    render(() => (
      <Menu.FilterProvider defaultValue="app">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.Clear data-testid="clear">X</Menu.Clear>
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' }) as HTMLInputElement
    fireEvent.click(screen.getByTestId('clear'))
    expect(input.value).toBe('')
    expect(document.activeElement).toBe(input)
  })

  it('allows ArrowLeft/ArrowRight caret movement in Menu.Input when query is non-empty', () => {
    render(() => (
      <Menu.FilterProvider defaultValue="app">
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

    const input = screen.getByRole('searchbox', { name: 'Search' })
    const leftEvent = new KeyboardEvent('keydown', {
      key: 'ArrowLeft',
      bubbles: true,
      cancelable: true,
    })
    input.dispatchEvent(leftEvent)
    expect(leftEvent.defaultPrevented).toBe(false)
  })

  it('allows Home/End caret movement in Menu.Input when query is non-empty', () => {
    render(() => (
      <Menu.FilterProvider defaultValue="app">
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item>Apple</Menu.Item>
                  <Menu.Item>Apricot</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    const homeEvent = new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true })
    input.dispatchEvent(homeEvent)
    expect(homeEvent.defaultPrevented).toBe(false)
  })

  it('does not submit an enclosing HTML form when pressing Enter on a highlighted item', () => {
    const onSubmit = vi.fn<(...args: Array<any>) => any>((e: Event) => e.preventDefault())
    const onItemClick = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <form onSubmit={onSubmit}>
        <Menu.FilterProvider autoHighlight="always">
          <Menu.Root defaultOpen>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Input aria-label="Search" />
                  <Menu.List>
                    <Menu.Item onClick={onItemClick}>Apple</Menu.Item>
                  </Menu.List>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </Menu.FilterProvider>
      </form>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onItemClick).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
