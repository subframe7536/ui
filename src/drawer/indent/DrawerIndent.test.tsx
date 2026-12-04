import { cleanup, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Drawer } from '../index'
import { useDrawerProviderContext } from '../provider/DrawerProviderContext'

afterEach(cleanup)

describe('<Drawer.Indent />', () => {
  it('sets data-active when any drawer is open and data-inactive when closed', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="bg" />
        <Drawer.Indent data-testid="indent">
          <Drawer.Root open={open()}>
            <Drawer.Trigger>Open</Drawer.Trigger>
          </Drawer.Root>
        </Drawer.Indent>
      </Drawer.Provider>
    ))

    const indent = screen.getByTestId('indent')
    const bg = screen.getByTestId('bg')

    expect(indent.getAttribute('data-inactive')).toBe('')
    expect(indent.getAttribute('data-active')).toBeNull()

    setOpen(true)
    flush()

    expect(indent.getAttribute('data-active')).toBe('')
    expect(indent.getAttribute('data-inactive')).toBeNull()
    expect(bg.getAttribute('data-active')).toBe('')
  })

  it('defaults to data-inactive and sets --drawer-swipe-progress to 0 outside Provider', () => {
    render(() => <Drawer.Indent data-testid="indent">App Content</Drawer.Indent>)

    const indent = screen.getByTestId('indent')
    expect(indent.tagName).toBe('DIV')
    expect(indent.getAttribute('data-inactive')).toBe('')
    expect(indent.style.getPropertyValue('--drawer-swipe-progress')).toBe('0')
  })

  it('syncs --drawer-swipe-progress and --drawer-height CSS variables from provider visualStateStore', () => {
    let setVisualState:
      | ((state: { swipeProgress?: number; frontmostHeight?: number }) => void)
      | undefined

    function StoreDriver() {
      const ctx = useDrawerProviderContext()
      setVisualState = (state) => ctx?.visualStateStore.set(state)
      return null
    }

    render(() => (
      <Drawer.Provider>
        <StoreDriver />
        <Drawer.Indent data-testid="indent">Main UI</Drawer.Indent>
      </Drawer.Provider>
    ))

    const indent = screen.getByTestId('indent')
    expect(indent.style.getPropertyValue('--drawer-swipe-progress')).toBe('0')
    expect(indent.style.getPropertyValue('--drawer-height')).toBe('')

    setVisualState?.({ swipeProgress: 0.45, frontmostHeight: 320 })

    expect(indent.style.getPropertyValue('--drawer-swipe-progress')).toBe('0.45')
    expect(indent.style.getPropertyValue('--drawer-height')).toBe('320px')

    setVisualState?.({ swipeProgress: 0, frontmostHeight: 0 })

    expect(indent.style.getPropertyValue('--drawer-swipe-progress')).toBe('0')
    expect(indent.style.getPropertyValue('--drawer-height')).toBe('')
  })

  it('supports function class/style props, string style, and render prop (tag + function)', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Provider>
        <Drawer.Indent
          data-testid="indent-str-style"
          style="color: red;"
          class={(state) => (state.active ? 'indent-on' : 'indent-off')}
        />
        <Drawer.Indent data-testid="indent-tag" render="main" />
        <Drawer.Indent
          data-testid="indent-fn"
          render={(props, state) => (
            <section {...props} data-state-active={String(state.active)}>
              Body
            </section>
          )}
        />
        <Drawer.Root open={open()}>
          <Drawer.Trigger>Open</Drawer.Trigger>
        </Drawer.Root>
      </Drawer.Provider>
    ))

    const strStyle = screen.getByTestId('indent-str-style')
    expect(strStyle.className).toBe('indent-off')
    expect(strStyle.style.color).toBe('red')
    expect(strStyle.style.getPropertyValue('--drawer-swipe-progress')).toBe('0')

    const tagEl = screen.getByTestId('indent-tag')
    expect(tagEl.tagName).toBe('MAIN')

    const fnEl = screen.getByTestId('indent-fn')
    expect(fnEl.tagName).toBe('SECTION')
    expect(fnEl.getAttribute('data-state-active')).toBe('false')

    setOpen(true)
    flush()

    expect(strStyle.className).toBe('indent-on')
    expect(tagEl.getAttribute('data-active')).toBe('')
  })
})
