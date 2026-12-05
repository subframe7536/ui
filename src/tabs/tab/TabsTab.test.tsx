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

  it('activates on primary pointer press focus when activateOnFocus is true', () => {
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
    fireEvent.pointerDown(tab2!, { button: 0 })
    fireEvent.focus(tab2!)
    fireEvent.pointerUp(document)
    flush()

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(tab2?.getAttribute('aria-selected')).toBe('true')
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

  it('supports custom id and tabindex props and forwards ref', () => {
    let capturedRef: HTMLButtonElement | undefined

    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab
            value="one"
            id="my-tab-1"
            tabindex={0}
            ref={(el) => {
              capturedRef = el
            }}
          >
            One
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Panel One</Tabs.Panel>
      </Tabs.Root>
    ))

    flush()
    const tab = screen.getByRole('tab')
    const panel = screen.getByRole('tabpanel')
    expect(tab.id).toBe('my-tab-1')
    expect(panel.getAttribute('aria-labelledby')).toBe('my-tab-1')
    expect(capturedRef).toBe(tab)
  })

  it('supports reactive class and style functions receiving TabsTabState', () => {
    const [disabled, setDisabled] = createSignal(false)

    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab
            value="one"
            class={(state) => `tab-${state.active ? 'active' : 'inactive'}-${state.orientation}`}
            style={(state) => ({ 'font-weight': state.active ? '700' : '400' })}
          >
            One
          </Tabs.Tab>
          <Tabs.Tab
            value="two"
            disabled={disabled()}
            class={(state) => (state.disabled ? 'is-disabled' : 'is-enabled')}
          >
            Two
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tab1, tab2] = screen.getAllByRole('tab')
    expect(tab1?.className).toBe('tab-active-horizontal')
    expect(tab1?.style.fontWeight).toBe('700')
    expect(tab2?.className).toBe('is-enabled')

    setDisabled(true)
    flush()
    expect(tab2?.className).toBe('is-disabled')
  })

  it('composes user onClick, onFocus, onKeyDown, onKeyUp, and onPointerDown handlers', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>()
    const onFocus = vi.fn<(...args: Array<any>) => any>()
    const onKeyDown = vi.fn<(...args: Array<any>) => any>()
    const onKeyUp = vi.fn<(...args: Array<any>) => any>()
    const onPointerDown = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab
            value="two"
            onClick={onClick}
            onFocus={onFocus}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onPointerDown={onPointerDown}
          >
            Two
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [, tab2] = screen.getAllByRole('tab')
    fireEvent.pointerDown(tab2!, { button: 0 })
    fireEvent.focus(tab2!)
    fireEvent.keyDown(tab2!, { key: 'Enter' })
    fireEvent.keyUp(tab2!, { key: 'Enter' })
    fireEvent.click(tab2!)
    flush()

    expect(onPointerDown).toHaveBeenCalledTimes(1)
    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onKeyDown).toHaveBeenCalledTimes(1)
    expect(onKeyUp).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(tab2?.getAttribute('aria-selected')).toBe('true')
  })

  describe('prop: nativeButton', () => {
    it('renders a native button with type="button" by default', () => {
      render(() => (
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one">One</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))

      const tab = screen.getByRole('tab')
      expect(tab.tagName).toBe('BUTTON')
      expect(tab.getAttribute('type')).toBe('button')
    })

    it('preserves explicit button type prop on native button', () => {
      render(() => (
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one" type="submit">
              One
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))

      const tab = screen.getByRole('tab')
      expect(tab.getAttribute('type')).toBe('submit')
    })

    it('supports non-native elements with nativeButton={false} and Enter/Space keyboard activation', () => {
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

    it('uses aria-disabled without native disabled attribute when disabled with nativeButton={false}', () => {
      render(() => (
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one">One</Tabs.Tab>
            <Tabs.Tab value="two" render="span" nativeButton={false} disabled>
              Two
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))

      const [, tab2] = screen.getAllByRole('tab')
      expect(tab2?.tagName).toBe('SPAN')
      expect(tab2?.getAttribute('aria-disabled')).toBe('true')
      expect(tab2?.hasAttribute('disabled')).toBe(false)
    })
  })

  describe('prop: render', () => {
    it('renders a custom intrinsic element when render is a tag string', () => {
      render(() => (
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one" render="a" nativeButton={false}>
              One
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))

      const tab = screen.getByRole('tab')
      expect(tab.tagName).toBe('A')
      expect(tab.getAttribute('aria-selected')).toBe('true')
    })

    it('renders via a function receiving merged props and reactive TabsTabState', () => {
      render(() => (
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab
              value="one"
              render={(props, state) => (
                <button {...props} data-testid="fn-tab" data-state-active={String(state.active)} />
              )}
            >
              One
            </Tabs.Tab>
            <Tabs.Tab value="two">Two</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      ))

      const tab1 = screen.getByTestId('fn-tab')
      const tab2 = screen.getByRole('tab', { name: 'Two' })
      expect(tab1.getAttribute('data-state-active')).toBe('true')

      fireEvent.click(tab2)
      flush()
      expect(tab1.getAttribute('data-state-active')).toBe('false')
    })
  })
})
