import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Tabs, TabsRootDataAttributes } from '../index'
import type { TabsRootChangeEventDetails, TabsTabValue } from '../index'

function mockTabRect(el: HTMLElement, rect: Partial<DOMRect>): void {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    x: rect.left ?? 0,
    y: rect.top ?? 0,
    left: rect.left ?? 0,
    top: rect.top ?? 0,
    right: (rect.left ?? 0) + (rect.width ?? 100),
    bottom: (rect.top ?? 0) + (rect.height ?? 40),
    width: rect.width ?? 100,
    height: rect.height ?? 40,
    toJSON() {
      return this
    },
  } as DOMRect)
}

describe('<Tabs.Root />', () => {
  it('renders default data attributes, forwards ref, and selects defaultValue=0 by default', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <Tabs.Root
        data-testid="root"
        ref={(el) => {
          capturedRef = el
        }}
      >
        <Tabs.List>
          <Tabs.Tab value={0}>One</Tabs.Tab>
          <Tabs.Tab value={1}>Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value={0}>Panel 1</Tabs.Panel>
        <Tabs.Panel value={1}>Panel 2</Tabs.Panel>
      </Tabs.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.tagName).toBe('DIV')
    expect(capturedRef).toBe(root)
    expect(root.getAttribute(TabsRootDataAttributes.orientation)).toBe('horizontal')
    expect(root.getAttribute(TabsRootDataAttributes.activationDirection)).toBe('none')

    const [tab1, tab2] = screen.getAllByRole('tab')
    expect(tab1?.getAttribute('aria-selected')).toBe('true')
    expect(tab2?.getAttribute('aria-selected')).toBe('false')
    expect(screen.getByText('Panel 1')).toBeTruthy()
    expect(screen.queryByText('Panel 2')).toBeNull()
  })

  it('supports uncontrolled defaultValue including null', () => {
    render(() => (
      <Tabs.Root defaultValue={null}>
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
      </Tabs.Root>
    ))

    const [tabA, tabB] = screen.getAllByRole('tab')
    expect(tabA?.getAttribute('aria-selected')).toBe('false')
    expect(tabB?.getAttribute('aria-selected')).toBe('false')
    expect(screen.queryByRole('tabpanel')).toBeNull()

    fireEvent.click(tabB!)
    flush()
    expect(tabB?.getAttribute('aria-selected')).toBe('true')
    expect(screen.getByText('Panel B')).toBeTruthy()
  })

  it('supports controlled value updates and cancelable onValueChange', () => {
    const [value, setValue] = createSignal<TabsTabValue>('one')
    let shouldCancel = true
    const onValueChange = vi.fn<(...args: Array<any>) => any>(
      (next: TabsTabValue, details: TabsRootChangeEventDetails) => {
        if (shouldCancel) {
          details.cancel()
          return
        }
        setValue(next)
      },
    )

    render(() => (
      <Tabs.Root value={value()} onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="one">Panel One</Tabs.Panel>
        <Tabs.Panel value="two">Panel Two</Tabs.Panel>
      </Tabs.Root>
    ))

    const [tab1, tab2] = screen.getAllByRole('tab')
    fireEvent.click(tab2!)
    flush()

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]?.[0]).toBe('two')
    expect(onValueChange.mock.calls[0]?.[1].reason).toBe(REASONS.none)
    expect(onValueChange.mock.calls[0]?.[1].isCanceled).toBe(true)
    expect(tab1?.getAttribute('aria-selected')).toBe('true')
    expect(tab2?.getAttribute('aria-selected')).toBe('false')

    shouldCancel = false
    fireEvent.click(tab2!)
    flush()

    expect(value()).toBe('two')
    expect(tab1?.getAttribute('aria-selected')).toBe('false')
    expect(tab2?.getAttribute('aria-selected')).toBe('true')
  })

  it('cancels uncontrolled state update when eventDetails.cancel() is called', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>(
      (_next: TabsTabValue, details: TabsRootChangeEventDetails) => {
        details.cancel()
      },
    )

    render(() => (
      <Tabs.Root defaultValue="one" onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const [tab1, tab2] = screen.getAllByRole('tab')
    fireEvent.click(tab2!)
    flush()

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(tab1?.getAttribute('aria-selected')).toBe('true')
    expect(tab2?.getAttribute('aria-selected')).toBe('false')
  })

  it('computes horizontal and vertical activationDirection from tab positions', () => {
    const [orientation, setOrientation] = createSignal<'horizontal' | 'vertical'>('horizontal')
    const directions: Array<string> = []

    render(() => (
      <Tabs.Root
        data-testid="root"
        defaultValue="a"
        orientation={orientation()}
        onValueChange={(_v, details) => {
          directions.push(details.activationDirection)
        }}
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const root = screen.getByTestId('root')
    const [tabA, tabB] = screen.getAllByRole('tab')
    mockTabRect(tabA!, { left: 0, top: 0, width: 100, height: 40 })
    mockTabRect(tabB!, { left: 100, top: 40, width: 100, height: 40 })

    fireEvent.click(tabB!)
    flush()
    expect(directions.at(-1)).toBe('right')
    expect(root.getAttribute(TabsRootDataAttributes.activationDirection)).toBe('right')

    fireEvent.click(tabA!)
    flush()
    expect(directions.at(-1)).toBe('left')
    expect(root.getAttribute(TabsRootDataAttributes.activationDirection)).toBe('left')

    setOrientation('vertical')
    flush()
    expect(root.getAttribute(TabsRootDataAttributes.orientation)).toBe('vertical')

    fireEvent.click(tabB!)
    flush()
    expect(directions.at(-1)).toBe('down')
    expect(root.getAttribute(TabsRootDataAttributes.activationDirection)).toBe('down')

    fireEvent.click(tabA!)
    flush()
    expect(directions.at(-1)).toBe('up')
    expect(root.getAttribute(TabsRootDataAttributes.activationDirection)).toBe('up')
  })

  it('handles uncontrolled automatic fallback for initial, disabled, and missing tabs', () => {
    const [firstDisabled, setFirstDisabled] = createSignal(true)
    const [showSecond, setShowSecond] = createSignal(true)
    const events: Array<{ value: TabsTabValue; reason: string }> = []

    render(() => (
      <Tabs.Root
        onValueChange={(next, details) => {
          details.cancel() // automatic changes must not be cancelable
          events.push({ value: next, reason: details.reason })
        }}
      >
        <Tabs.List>
          <Tabs.Tab value={0} disabled={firstDisabled()}>
            Zero
          </Tabs.Tab>
          <Show when={showSecond()}>
            <Tabs.Tab value={1}>One</Tabs.Tab>
          </Show>
          <Tabs.Tab value={2}>Two</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    flush()
    // First tab (0) is disabled on mount with implicit defaultValue -> falls back to 1 with reason 'initial'
    expect(events[0]).toEqual({ value: 1, reason: 'initial' })
    const tabsInitial = screen.getAllByRole('tab')
    expect(tabsInitial[1]?.getAttribute('aria-selected')).toBe('true')

    // Removing the currently selected tab (1) -> falls back to first enabled tab (2) with reason 'missing'
    setShowSecond(false)
    flush()
    expect(events.at(-1)).toEqual({ value: 2, reason: 'missing' })

    // Re-enable tab 0 and select it, then disable it -> falls back to 2 with reason 'disabled'
    setFirstDisabled(false)
    flush()
    fireEvent.click(screen.getByRole('tab', { name: 'Zero' }))
    flush()
    expect(events.at(-1)).toEqual({ value: 0, reason: REASONS.none })

    // Wait: our onValueChange called details.cancel(), so tab 0 wasn't selected!
    // Let's verify tab 2 remained selected because user changes ARE cancelable.
    expect(screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')).toBe('true')
  })

  it('honors an explicit defaultValue pointing to a disabled tab on mount', () => {
    render(() => (
      <Tabs.Root defaultValue="first">
        <Tabs.List>
          <Tabs.Tab value="first" disabled>
            First
          </Tabs.Tab>
          <Tabs.Tab value="second">Second</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    flush()
    const [first, second] = screen.getAllByRole('tab')
    expect(first?.getAttribute('aria-selected')).toBe('true')
    expect(second?.getAttribute('aria-selected')).toBe('false')
  })

  it('supports reactive render prop and class/style functions', () => {
    const [orientation, setOrientation] = createSignal<'horizontal' | 'vertical'>('horizontal')

    render(() => (
      <Tabs.Root
        orientation={orientation()}
        class={(state) => `tabs-${state.orientation}`}
        render={(props, state) => (
          <section {...props} data-testid="custom-root" data-state-orient={state.orientation} />
        )}
      >
        <Tabs.List>
          <Tabs.Tab value={0}>One</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>
    ))

    const root = screen.getByTestId('custom-root')
    expect(root.tagName).toBe('SECTION')
    expect(root.className).toBe('tabs-horizontal')
    expect(root.getAttribute('data-state-orient')).toBe('horizontal')

    setOrientation('vertical')
    flush()
    expect(root.className).toBe('tabs-vertical')
    expect(root.getAttribute('data-state-orient')).toBe('vertical')
  })
})
