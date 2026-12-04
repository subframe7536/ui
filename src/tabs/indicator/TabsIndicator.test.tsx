import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { CSPProvider } from '../../csp-provider'
import { Tabs, TabsIndicatorCssVars, TabsIndicatorDataAttributes } from '../index'

function mockElementBox(
  el: HTMLElement,
  box: {
    left: number
    top: number
    width: number
    height: number
    scrollWidth?: number
    scrollHeight?: number
  },
): void {
  Object.defineProperty(el, 'offsetLeft', { configurable: true, value: box.left })
  Object.defineProperty(el, 'offsetTop', { configurable: true, value: box.top })
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: box.width })
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: box.height })
  Object.defineProperty(el, 'scrollWidth', {
    configurable: true,
    value: box.scrollWidth ?? box.width,
  })
  Object.defineProperty(el, 'scrollHeight', {
    configurable: true,
    value: box.scrollHeight ?? box.height,
  })
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    x: box.left,
    y: box.top,
    left: box.left,
    top: box.top,
    right: box.left + box.width,
    bottom: box.top + box.height,
    width: box.width,
    height: box.height,
    toJSON() {
      return this
    },
  } as DOMRect)
}

describe('<Tabs.Indicator />', () => {
  const OriginalResizeObserver = globalThis.ResizeObserver

  afterEach(() => {
    globalThis.ResizeObserver = OriginalResizeObserver
    vi.restoreAllMocks()
  })

  it('computes CSS custom properties from active tab layout and updates on tab switch and ResizeObserver', () => {
    let resizeCallback: ResizeObserverCallback | undefined

    // No-op mock: the methods intentionally ignore instance state.
    /* oxlint-disable class-methods-use-this */
    class MockResizeObserver implements ResizeObserver {
      constructor(cb: ResizeObserverCallback) {
        resizeCallback = cb
      }
      observe = (): void => {}
      unobserve = (): void => {}
      disconnect = (): void => {}
    }
    /* oxlint-enable class-methods-use-this */

    globalThis.ResizeObserver = MockResizeObserver

    render(() => (
      <Tabs.Root defaultValue="one">
        <Tabs.List data-testid="list">
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Tab value="two">Two</Tabs.Tab>
          <Tabs.Indicator data-testid="indicator" style={{ opacity: '0.8' }} />
        </Tabs.List>
      </Tabs.Root>
    ))

    const list = screen.getByTestId('list')
    const [tab1, tab2] = screen.getAllByRole('tab')
    const indicator = screen.getByTestId('indicator')

    expect(indicator.getAttribute('role')).toBe('presentation')
    expect(indicator.getAttribute(TabsIndicatorDataAttributes.orientation)).toBe('horizontal')
    expect(indicator.getAttribute(TabsIndicatorDataAttributes.activationDirection)).toBe('none')

    mockElementBox(list, {
      left: 0,
      top: 0,
      width: 300,
      height: 40,
      scrollWidth: 300,
      scrollHeight: 40,
    })
    mockElementBox(tab1!, { left: 10, top: 0, width: 80, height: 40 })
    mockElementBox(tab2!, { left: 110, top: 0, width: 120, height: 40 })

    resizeCallback?.([], {} as ResizeObserver)
    flush()

    expect(indicator.hidden).toBe(false)
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabLeft)).toBe('10px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabRight)).toBe('210px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabTop)).toBe('0px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabBottom)).toBe('0px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabWidth)).toBe('80px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabHeight)).toBe('40px')
    expect(indicator.style.opacity).toBe('0.8')

    fireEvent.click(tab2!)
    flush()

    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabLeft)).toBe('110px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabRight)).toBe('70px')
    expect(indicator.style.getPropertyValue(TabsIndicatorCssVars.activeTabWidth)).toBe('120px')
    expect(indicator.getAttribute(TabsIndicatorDataAttributes.activationDirection)).toBe('right')
  })

  it('does not render when Tabs.Root value is null', () => {
    const [value, setValue] = createSignal<string | null>(null)

    render(() => (
      <Tabs.Root value={value()}>
        <Tabs.List>
          <Tabs.Tab value="one">One</Tabs.Tab>
          <Tabs.Indicator data-testid="indicator" />
        </Tabs.List>
      </Tabs.Root>
    ))

    expect(screen.queryByTestId('indicator')).toBeNull()

    setValue('one')
    flush()
    expect(screen.getByTestId('indicator')).toBeTruthy()
  })

  it('renders prehydration script with CSP nonce when renderBeforeHydration is true', () => {
    const { container } = render(() => (
      <CSPProvider nonce="test-nonce-123">
        <Tabs.Root defaultValue="one">
          <Tabs.List>
            <Tabs.Tab value="one">One</Tabs.Tab>
            <Tabs.Indicator renderBeforeHydration />
          </Tabs.List>
        </Tabs.Root>
      </CSPProvider>
    ))

    const script = container.querySelector('script')
    expect(script).toBeTruthy()
    expect(script?.getAttribute('nonce')).toBe('test-nonce-123')
    expect(script?.innerHTML).toContain('--active-tab-')
  })
})
