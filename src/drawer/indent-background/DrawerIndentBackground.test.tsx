import { cleanup, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Drawer } from '../index'

afterEach(cleanup)

describe('<Drawer.IndentBackground />', () => {
  it('sets data-active when any drawer is open and data-inactive when closed', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="bg" />
        <Drawer.Root open={open()}>
          <Drawer.Trigger>Open</Drawer.Trigger>
        </Drawer.Root>
      </Drawer.Provider>
    ))

    const background = screen.getByTestId('bg')

    expect(background.getAttribute('data-inactive')).toBe('')
    expect(background.getAttribute('data-active')).toBeNull()

    setOpen(true)
    flush()

    expect(background.getAttribute('data-active')).toBe('')
    expect(background.getAttribute('data-inactive')).toBeNull()

    setOpen(false)
    flush()

    expect(background.getAttribute('data-inactive')).toBe('')
    expect(background.getAttribute('data-active')).toBeNull()
  })

  it('defaults to data-inactive when rendered outside Drawer.Provider', () => {
    render(() => <Drawer.IndentBackground data-testid="bg" />)

    const background = screen.getByTestId('bg')
    expect(background.tagName).toBe('DIV')
    expect(background.getAttribute('data-inactive')).toBe('')
    expect(background.getAttribute('data-active')).toBeNull()
  })

  it('supports function class and style props receiving state', () => {
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Drawer.Provider>
        <Drawer.IndentBackground
          data-testid="bg"
          class={(state) => (state.active ? 'bg-active' : 'bg-inactive')}
          style={(state) => ({ opacity: state.active ? '1' : '0' })}
        />
        <Drawer.Root open={open()}>
          <Drawer.Trigger>Open</Drawer.Trigger>
        </Drawer.Root>
      </Drawer.Provider>
    ))

    const background = screen.getByTestId('bg')
    expect(background.className).toBe('bg-inactive')
    expect(background.style.opacity).toBe('0')

    setOpen(true)
    flush()

    expect(background.className).toBe('bg-active')
    expect(background.style.opacity).toBe('1')
  })

  it('supports render prop as string tag and function', () => {
    const [open, setOpen] = createSignal(true)

    render(() => (
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="bg-tag" render="section" />
        <Drawer.IndentBackground
          data-testid="bg-fn"
          render={(props, state) => <aside {...props} data-custom-active={String(state.active)} />}
        />
        <Drawer.Root open={open()}>
          <Drawer.Trigger>Open</Drawer.Trigger>
        </Drawer.Root>
      </Drawer.Provider>
    ))

    const bgTag = screen.getByTestId('bg-tag')
    expect(bgTag.tagName).toBe('SECTION')
    expect(bgTag.getAttribute('data-active')).toBe('')

    const bgFn = screen.getByTestId('bg-fn')
    expect(bgFn.tagName).toBe('ASIDE')
    expect(bgFn.getAttribute('data-custom-active')).toBe('true')

    setOpen(false)
    flush()
    expect(bgFn.getAttribute('data-inactive')).toBe('')
  })
})
