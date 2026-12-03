import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { useCSPContext } from '../internals/csp-context'
import { Select } from '../select'
import { CSPProvider } from './index'

function CSPProbe(props: { testId?: string }) {
  const csp = useCSPContext()
  return (
    <span
      data-testid={props.testId ?? 'csp'}
      data-nonce={csp.nonce() ?? ''}
      data-disable-style-elements={String(csp.disableStyleElements())}
    />
  )
}

function queryDisableScrollbarStyle() {
  const styles = Array.from(document.querySelectorAll('style'))
  return (
    styles.find((element) => element.textContent?.includes('.base-ui-disable-scrollbar')) ?? null
  )
}

describe('<CSPProvider />', () => {
  it('provides default values outside a provider', () => {
    render(() => <CSPProbe />)

    const probe = screen.getByTestId('csp')
    expect(probe.getAttribute('data-nonce')).toBe('')
    expect(probe.getAttribute('data-disable-style-elements')).toBe('false')
  })

  it('provides reactive nonce and disableStyleElements values to descendants', () => {
    const [nonce, setNonce] = createSignal<string | undefined>('test-nonce')
    const [disabled, setDisabled] = createSignal(false)

    render(() => (
      <CSPProvider nonce={nonce()} disableStyleElements={disabled()}>
        <CSPProbe />
      </CSPProvider>
    ))

    const probe = screen.getByTestId('csp')
    expect(probe.getAttribute('data-nonce')).toBe('test-nonce')
    expect(probe.getAttribute('data-disable-style-elements')).toBe('false')

    setNonce('next-nonce')
    setDisabled(true)
    flush()

    expect(probe.getAttribute('data-nonce')).toBe('next-nonce')
    expect(probe.getAttribute('data-disable-style-elements')).toBe('true')
  })

  it('supports nested CSPProvider overrides', () => {
    render(() => (
      <CSPProvider nonce="outer-nonce">
        <CSPProbe testId="outer" />
        <CSPProvider nonce="inner-nonce" disableStyleElements>
          <CSPProbe testId="inner" />
        </CSPProvider>
      </CSPProvider>
    ))

    expect(screen.getByTestId('outer').getAttribute('data-nonce')).toBe('outer-nonce')
    expect(screen.getByTestId('outer').getAttribute('data-disable-style-elements')).toBe('false')
    expect(screen.getByTestId('inner').getAttribute('data-nonce')).toBe('inner-nonce')
    expect(screen.getByTestId('inner').getAttribute('data-disable-style-elements')).toBe('true')
  })

  it('does not render Select inline style tags when disableStyleElements is true', () => {
    render(() => (
      <CSPProvider disableStyleElements>
        <Select.Root defaultOpen>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.Item value="a">a</Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </CSPProvider>
    ))

    expect(queryDisableScrollbarStyle()).toBeNull()
  })
})
