import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { Tabs, TabsListDataAttributes } from '../index'

describe('<Tabs.List />', () => {
  it('throws when rendered outside <Tabs.Root>', () => {
    expect(() => render(() => <Tabs.List />)).toThrow(/TabsRoot/)
  })

  it('renders role="tablist" with aria-orientation only when vertical', () => {
    render(() => (
      <div>
        <Tabs.Root orientation="horizontal">
          <Tabs.List aria-label="Horizontal">
            <Tabs.Tab value="a">A</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
        <Tabs.Root orientation="vertical">
          <Tabs.List aria-label="Vertical">
            <Tabs.Tab value="a">A</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      </div>
    ))

    const horizontal = screen.getByRole('tablist', { name: 'Horizontal' })
    const vertical = screen.getByRole('tablist', { name: 'Vertical' })

    expect(horizontal.hasAttribute('aria-orientation')).toBe(false)
    expect(horizontal.getAttribute(TabsListDataAttributes.orientation)).toBe('horizontal')
    expect(vertical.getAttribute('aria-orientation')).toBe('vertical')
    expect(vertical.getAttribute(TabsListDataAttributes.orientation)).toBe('vertical')
  })

  it('navigates horizontally with ArrowLeft/ArrowRight/Home/End, skipping disabled tabs and looping by default', () => {
    render(() => (
      <Tabs.Root defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b" disabled>
            B
          </Tabs.Tab>
          <Tabs.Tab value="c">C</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tabA, , tabC] = screen.getAllByRole('tab')
    tabA!.focus()
    flush()

    fireEvent.keyDown(tabA!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabC)
    // activateOnFocus defaults to false, so tab A remains active
    expect(tabA?.getAttribute('aria-selected')).toBe('true')
    expect(tabC?.getAttribute('aria-selected')).toBe('false')

    // Looping wraps back to tab A
    fireEvent.keyDown(tabC!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabA)

    fireEvent.keyDown(tabA!, { key: 'End' })
    flush()
    expect(document.activeElement).toBe(tabC)

    fireEvent.keyDown(tabC!, { key: 'Home' })
    flush()
    expect(document.activeElement).toBe(tabA)
  })

  it('respects loopFocus={false} and vertical orientation', () => {
    render(() => (
      <Tabs.Root defaultValue="a" orientation="vertical">
        <Tabs.List loopFocus={false}>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tabA, tabB] = screen.getAllByRole('tab')
    tabA!.focus()
    flush()

    // ArrowRight does nothing in vertical mode
    fireEvent.keyDown(tabA!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabA)

    fireEvent.keyDown(tabA!, { key: 'ArrowDown' })
    flush()
    expect(document.activeElement).toBe(tabB)

    // At end with loopFocus=false, stays on tabB
    fireEvent.keyDown(tabB!, { key: 'ArrowDown' })
    flush()
    expect(document.activeElement).toBe(tabB)

    fireEvent.keyDown(tabB!, { key: 'ArrowUp' })
    flush()
    expect(document.activeElement).toBe(tabA)
  })

  it('activates tabs automatically on arrow navigation when activateOnFocus is true', () => {
    render(() => (
      <Tabs.Root defaultValue="a">
        <Tabs.List activateOnFocus>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tabA, tabB] = screen.getAllByRole('tab')
    tabA!.focus()
    flush()

    fireEvent.keyDown(tabA!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabB)
    expect(tabB?.getAttribute('aria-selected')).toBe('true')
    expect(tabA?.getAttribute('aria-selected')).toBe('false')
  })

  it('mirrors horizontal arrow keys in RTL via DirectionProvider', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <Tabs.Root defaultValue="a">
          <Tabs.List>
            <Tabs.Tab value="a">A</Tabs.Tab>
            <Tabs.Tab value="b">B</Tabs.Tab>
            <Tabs.Tab value="c">C</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      </DirectionProvider>
    ))

    const [tabA, tabB, tabC] = screen.getAllByRole('tab')
    tabA!.focus()
    flush()

    // In RTL, ArrowLeft advances forward to B
    fireEvent.keyDown(tabA!, { key: 'ArrowLeft' })
    flush()
    expect(document.activeElement).toBe(tabB)

    // In RTL, ArrowRight moves backward to A, and again wraps to C
    fireEvent.keyDown(tabB!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabA)

    fireEvent.keyDown(tabA!, { key: 'ArrowRight' })
    flush()
    expect(document.activeElement).toBe(tabC)
  })
})
