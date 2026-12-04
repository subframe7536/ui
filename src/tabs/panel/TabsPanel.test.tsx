import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Tabs, TabsPanelDataAttributes } from '../index'

describe('<Tabs.Panel />', () => {
  it('throws when rendered outside <Tabs.Root>', () => {
    expect(() => render(() => <Tabs.Panel value="one" keepMounted />)).toThrow(/TabsRoot/)
  })

  it('renders active panel with role="tabpanel", aria-labelledby, tabindex=0, and data-index', () => {
    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one" data-testid="panel-1">
          Content 1
        </Tabs.Panel>
        <Tabs.Panel value="two" data-testid="panel-2">
          Content 2
        </Tabs.Panel>
      </Tabs.Root>
    ))

    flush()
    const [tab1, tab2] = screen.getAllByRole('tab')
    const panel1 = screen.getByTestId('panel-1')

    expect(panel1.getAttribute('role')).toBe('tabpanel')
    expect(panel1.getAttribute('aria-labelledby')).toBe(tab1?.id)
    expect(panel1.hidden).toBe(false)
    expect(panel1.tabIndex).toBe(0)
    expect(panel1.getAttribute(TabsPanelDataAttributes.index)).toBe('0')
    expect(panel1.hasAttribute(TabsPanelDataAttributes.hidden)).toBe(false)
    expect(panel1.getAttribute(TabsPanelDataAttributes.orientation)).toBe('horizontal')
    expect(screen.queryByTestId('panel-2')).toBeNull()

    fireEvent.click(tab2!)
    flush()
    expect(screen.queryByTestId('panel-1')).toBeNull()
    const panel2 = screen.getByTestId('panel-2')
    expect(panel2.getAttribute('aria-labelledby')).toBe(tab2?.id)
    expect(panel2.hidden).toBe(false)
    expect(panel2.tabIndex).toBe(0)
  })

  it('keeps inactive panels in DOM with hidden, data-hidden, tabindex=-1, and inert when keepMounted is true', () => {
    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one" keepMounted data-testid="panel-1">
          Content 1
        </Tabs.Panel>
        <Tabs.Panel value="two" keepMounted data-testid="panel-2">
          Content 2
        </Tabs.Panel>
      </Tabs.Root>
    ))

    flush()
    const panel1 = screen.getByTestId('panel-1')
    const panel2 = screen.getByTestId('panel-2')

    expect(panel1.hidden).toBe(false)
    expect(panel1.tabIndex).toBe(0)
    expect(panel1.hasAttribute(TabsPanelDataAttributes.hidden)).toBe(false)
    expect(panel1.hasAttribute('inert')).toBe(false)

    expect(panel2.hidden).toBe(true)
    expect(panel2.tabIndex).toBe(-1)
    expect(panel2.hasAttribute(TabsPanelDataAttributes.hidden)).toBe(true)
    expect(panel2.hasAttribute('inert')).toBe(true)
    expect(panel2.getAttribute(TabsPanelDataAttributes.index)).toBe('1')
  })

  it('keeps the surviving registration when a shadowed panel unmounts', () => {
    const [showShadowed, setShowShadowed] = createSignal(true)

    render(() => (
      <Tabs.Root value="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Show when={showShadowed()}>
          <Tabs.Panel value="b" keepMounted data-testid="shadowed" />
        </Show>
        <Tabs.Panel value="b" keepMounted data-testid="owner" />
      </Tabs.Root>
    ))

    flush()
    const [, tabB] = screen.getAllByRole('tab')
    const owner = screen.getByTestId('owner')
    expect(tabB?.getAttribute('aria-controls')).toBe(owner.id)

    setShowShadowed(false)
    flush()
    expect(screen.queryByTestId('shadowed')).toBeNull()
    expect(tabB?.getAttribute('aria-controls')).toBe(owner.id)
  })
})
