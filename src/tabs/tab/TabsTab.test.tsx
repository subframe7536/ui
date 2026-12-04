import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Errored, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Tabs, TabsTabDataAttributes } from '../index'

describe('<Tabs.Tab />', () => {
  it('throws when rendered outside <Tabs.List>', () => {
    let caughtError: unknown
    render(() => (
      <Errored
        fallback={(err) => {
          caughtError = err()
          return null
        }}
      >
        <Tabs.Root>
          <Tabs.Tab value="a">A</Tabs.Tab>
        </Tabs.Root>
      </Errored>
    ))
    expect(caughtError).toBeInstanceOf(Error)
    expect((caughtError as Error).message).toMatch(/TabsList/)
  })

  it('links aria-controls to the matching panel and reflects active/disabled data attributes', () => {
    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two" disabled>
            Two
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Panel One</Tabs.Panel>
        <Tabs.Panel value="two" keepMounted>
          Panel Two
        </Tabs.Panel>
      </Tabs.Root>
    ))

    flush()
    const [tab1, tab2] = screen.getAllByRole('tab')
    const panel1 = screen.getByText('Panel One')
    const panel2 = screen.getByText('Panel Two')

    expect(tab1?.getAttribute('aria-selected')).toBe('true')
    expect(tab1?.getAttribute('aria-controls')).toBe(panel1.id)
    expect(tab1?.hasAttribute(TabsTabDataAttributes.active)).toBe(true)
    expect(tab1?.hasAttribute(TabsTabDataAttributes.disabled)).toBe(false)
    expect(tab1?.getAttribute(TabsTabDataAttributes.orientation)).toBe('horizontal')
    expect(tab1?.tabIndex).toBe(0)

    expect(tab2?.getAttribute('aria-selected')).toBe('false')
    expect(tab2?.getAttribute('aria-controls')).toBe(panel2.id)
    expect(tab2?.getAttribute('aria-disabled')).toBe('true')
    expect(tab2?.hasAttribute(TabsTabDataAttributes.disabled)).toBe(true)
    expect(tab2?.hasAttribute(TabsTabDataAttributes.active)).toBe(false)
    expect(tab2?.tabIndex).toBe(-1)
  })

  it('does not activate disabled tabs on click or focus and does not re-emit on active click', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Tabs.Root defaultValue="one" onValueChange={onValueChange}>
        <Tabs.List activateOnFocus>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two" disabled>
            Two
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tab1, tab2] = screen.getAllByRole('tab')
    fireEvent.click(tab1!)
    fireEvent.click(tab2!)
    fireEvent.focus(tab2!)
    flush()

    expect(onValueChange).not.toHaveBeenCalled()
    expect(tab1?.getAttribute('aria-selected')).toBe('true')
  })

  it('supports non-native button elements with nativeButton={false} and keyboard activation', () => {
    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab value="one" render="div" nativeButton={false}>
            One
          </Tabs.Tab>
          <Tabs.Tab value="two" render="div" nativeButton={false}>
            Two
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tab1, tab2] = screen.getAllByRole('tab')
    expect(tab1?.tagName).toBe('DIV')
    expect(tab1?.hasAttribute('type')).toBe(false)

    tab2!.focus()
    fireEvent.keyDown(tab2!, { key: 'Enter' })
    flush()
    expect(tab2?.getAttribute('aria-selected')).toBe('true')

    tab1!.focus()
    fireEvent.keyDown(tab1!, { key: ' ' })
    fireEvent.keyUp(tab1!, { key: ' ' })
    flush()
    expect(tab1?.getAttribute('aria-selected')).toBe('true')
  })

  it('does not activate on secondary pointer press focus when activateOnFocus is true', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Tabs.Root defaultValue="one" onValueChange={onValueChange}>
        <Tabs.List activateOnFocus>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [, tab2] = screen.getAllByRole('tab')
    fireEvent.pointerDown(tab2!, { button: 2 })
    fireEvent.focus(tab2!)
    fireEvent.pointerUp(document)
    flush()

    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('syncs roving tabindex when controlled value changes externally', () => {
    const [value, setValue] = createSignal('one')

    render(() => (
      <Tabs.Root value={value()}>
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    flush()
    const [tab1, tab2] = screen.getAllByRole('tab')
    expect(tab1?.tabIndex).toBe(0)
    expect(tab2?.tabIndex).toBe(-1)

    setValue('two')
    flush()
    expect(tab1?.tabIndex).toBe(-1)
    expect(tab2?.tabIndex).toBe(0)
  })
})
