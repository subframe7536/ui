import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush, Show } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Menu } from '../index'

describe('<Menu.List />', () => {
  it('throws when rendered outside Menu.Root', () => {
    expect(() => {
      render(() => <Menu.List />)
    }).toThrow(/MenuRootContext is missing/)
  })

  it('renders role="menu" on Menu.List and moves role="presentation" onto Menu.Popup', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup data-testid="popup">
              <Menu.List data-testid="list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByTestId('popup')
    const list = screen.getByTestId('list')
    expect(list.getAttribute('role')).toBe('menu')
    expect(popup.getAttribute('role')).not.toBe('menu')
  })

  it('sets tabindex=-1 on the list element', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List data-testid="list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByTestId('list').getAttribute('tabindex')).toBe('-1')
  })

  it('assigns a generated id to Menu.List', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List data-testid="list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByTestId('list').id).toBeTruthy()
  })

  it('preserves a custom id prop on Menu.List', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List id="custom-list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu').id).toBe('custom-list')
  })

  it('sets aria-labelledby to the trigger id by default', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger id="trigger-btn">Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu').getAttribute('aria-labelledby')).toBe('trigger-btn')
  })

  it('uses explicit aria-labelledby over trigger id', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger id="trigger-btn">Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List aria-labelledby="external-heading">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu').getAttribute('aria-labelledby')).toBe('external-heading')
  })

  it('omits automatic aria-labelledby when aria-label is provided', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Trigger id="trigger-btn">Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List aria-label="Actions list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByRole('menu', { name: 'Actions list' })
    expect(list.getAttribute('aria-label')).toBe('Actions list')
    expect(list.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('sets aria-orientation="horizontal" when Menu.Root orientation is horizontal', () => {
    render(() => (
      <Menu.Root defaultOpen orientation="horizontal">
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu').getAttribute('aria-orientation')).toBe('horizontal')
  })

  it('omits aria-orientation when orientation is vertical (default)', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByRole('menu').hasAttribute('aria-orientation')).toBe(false)
  })

  it('focuses Menu.List when the menu opens without a filter input', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Open</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List data-testid="list">
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(screen.getByTestId('list')).toBeTruthy()
    expect(document.activeElement?.contains(screen.getByTestId('list'))).toBe(true)
  })

  it('navigates items inside Menu.List with ArrowDown and ArrowUp', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>First</Menu.Item>
                <Menu.Item>Second</Menu.Item>
                <Menu.Item>Third</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByRole('menu')
    fireEvent.keyDown(list, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'First' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    fireEvent.keyDown(list, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: 'Second' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    fireEvent.keyDown(list, { key: 'ArrowUp' })
    expect(screen.getByRole('menuitem', { name: 'First' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('navigates items inside Menu.List with Home and End', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>Alpha</Menu.Item>
                <Menu.Item>Beta</Menu.Item>
                <Menu.Item>Gamma</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByRole('menu')
    fireEvent.keyDown(list, { key: 'End' })
    expect(screen.getByRole('menuitem', { name: 'Gamma' }).getAttribute('data-highlighted')).toBe(
      '',
    )
    fireEvent.keyDown(list, { key: 'Home' })
    expect(screen.getByRole('menuitem', { name: 'Alpha' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('supports typeahead navigation inside Menu.List', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List>
                <Menu.Item>Apple</Menu.Item>
                <Menu.Item>Mango</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByRole('menu')
    fireEvent.keyDown(list, { key: 'm' })
    expect(screen.getByRole('menuitem', { name: 'Mango' }).getAttribute('data-highlighted')).toBe(
      '',
    )
  })

  it('shares the popup cleanly with header content outside Menu.List', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <div data-testid="header">Menu Header</div>
              <Menu.List>
                <Menu.Item>Item A</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(screen.getByTestId('header').textContent).toBe('Menu Header')
    expect(screen.getByRole('menu').contains(screen.getByTestId('header'))).toBe(false)
    expect(
      screen.getByRole('menu').contains(screen.getByRole('menuitem', { name: 'Item A' })),
    ).toBe(true)
  })

  it('cleans up list registration on unmount so popup restores role="menu"', () => {
    const [showList, setShowList] = createSignal(true)
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup data-testid="popup">
              <Show when={showList()}>
                <Menu.List data-testid="list">
                  <Menu.Item>One</Menu.Item>
                </Menu.List>
              </Show>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const popup = screen.getByTestId('popup')
    expect(popup.getAttribute('role')).not.toBe('menu')

    setShowList(false)
    flush()
    expect(popup.getAttribute('role')).toBe('menu')
  })

  it('supports function render prop', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List render={(p) => <section {...p} data-custom="list-fn" />}>
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByRole('menu')
    expect(list.tagName).toBe('SECTION')
    expect(list.getAttribute('data-custom')).toBe('list-fn')
  })

  it('supports class and style callbacks', () => {
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List
                data-testid="list"
                class={() => 'custom-list-cls'}
                style={() => ({ padding: '4px' })}
              >
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const list = screen.getByTestId('list')
    expect(list.className).toBe('custom-list-cls')
    expect(list.style.padding).toBe('4px')
  })

  it('forwards ref to the list DOM node', () => {
    let listEl: HTMLElement | undefined
    render(() => (
      <Menu.Root defaultOpen>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List
                data-testid="list"
                ref={(el) => {
                  listEl = el
                }}
              >
                <Menu.Item>One</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    expect(listEl).toBe(screen.getByTestId('list'))
  })

  it('points the trigger aria-controls at the list', () => {
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup data-testid="popup">
              <Menu.List data-testid="list">
                <Menu.Item>Rename</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Actions' })
    fireEvent.click(trigger)

    const list = screen.getByTestId('list')
    expect(list.getAttribute('aria-labelledby')).toBe(trigger.id)
    expect(screen.getByTestId('popup').getAttribute('role')).toBe('presentation')
    expect(screen.getByTestId('popup').hasAttribute('aria-labelledby')).toBe(false)
    expect(trigger.getAttribute('aria-controls')).toBe(list.id)
  })

  it('updates the trigger when the open list changes its id', () => {
    const [listId, setListId] = createSignal('old-list')
    render(() => (
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List data-testid="list" id={listId()}>
                <Menu.Item>Rename</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Actions' })
    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-controls')).toBe('old-list')

    setListId('new-list')
    flush()
    expect(trigger.getAttribute('aria-controls')).toBe('new-list')
  })

  it('does not point an inactive trigger at the list', () => {
    const handle = Menu.createHandle()
    render(() => (
      <>
        <Menu.Trigger handle={handle}>First</Menu.Trigger>
        <Menu.Trigger handle={handle}>Second</Menu.Trigger>
        <Menu.Root handle={handle}>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.List data-testid="list">
                  <Menu.Item>Rename</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </>
    ))

    const first = screen.getByRole('button', { name: 'First' })
    const second = screen.getByRole('button', { name: 'Second' })
    fireEvent.click(first)

    const list = screen.getByTestId('list')
    expect(first.getAttribute('aria-controls')).toBe(list.id)
    expect(second.hasAttribute('aria-controls')).toBe(false)
  })

  it('enters the list from the end with ArrowUp after a pointer open without looping', () => {
    render(() => (
      <Menu.Root loopFocus={false}>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.List data-testid="list">
                <Menu.Item>Rename</Menu.Item>
                <Menu.Item>Duplicate</Menu.Item>
                <Menu.Item>Delete</Menu.Item>
              </Menu.List>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Actions' })
    fireEvent.mouseDown(trigger, { detail: 1 })
    fireEvent.click(trigger, { detail: 1 })

    const list = screen.getByTestId('list')
    expect(document.activeElement).toBe(list)

    fireEvent.keyDown(list, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Delete' }))
  })

  it('works with Menu.FilterProvider and Menu.Input inside the same popup', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Menu.FilterProvider>
        <Menu.Root defaultOpen>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Input aria-label="Search" />
                <Menu.List>
                  <Menu.Item onClick={onClick}>Alpha</Menu.Item>
                  <Menu.Item>Beta</Menu.Item>
                </Menu.List>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menu.FilterProvider>
    ))

    const input = screen.getByRole('searchbox', { name: 'Search' })
    expect(input.getAttribute('aria-controls')).toBe(screen.getByRole('menu').id)
    fireEvent.input(input, { target: { value: 'alp' } })
    expect(screen.getByRole('menuitem', { name: 'Alpha' })).toBeTruthy()
    expect(screen.queryByRole('menuitem', { name: 'Beta' })).toBeNull()
  })
})
