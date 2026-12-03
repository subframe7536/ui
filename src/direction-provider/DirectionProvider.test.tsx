import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { DirectionProvider, useDirection } from './index'
import type { TextDirection } from './index'

function DirectionProbe(props: { testId?: string }) {
  const direction = useDirection()
  return <span data-testid={props.testId ?? 'direction'}>{direction()}</span>
}

describe('<DirectionProvider />', () => {
  it('defaults useDirection to ltr outside a provider', () => {
    render(() => <DirectionProbe />)

    expect(screen.getByTestId('direction').textContent).toBe('ltr')
  })

  it('defaults to ltr when direction prop is omitted', () => {
    render(() => (
      <DirectionProvider>
        <DirectionProbe />
      </DirectionProvider>
    ))

    expect(screen.getByTestId('direction').textContent).toBe('ltr')
  })

  it('provides the configured direction to descendants and updates reactively', () => {
    const [dir, setDir] = createSignal<TextDirection>('rtl')

    render(() => (
      <DirectionProvider direction={dir()}>
        <DirectionProbe />
      </DirectionProvider>
    ))

    expect(screen.getByTestId('direction').textContent).toBe('rtl')

    setDir('ltr')
    flush()

    expect(screen.getByTestId('direction').textContent).toBe('ltr')
  })

  it('supports nested DirectionProvider overrides', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <DirectionProbe testId="outer" />
        <DirectionProvider direction="ltr">
          <DirectionProbe testId="inner" />
        </DirectionProvider>
      </DirectionProvider>
    ))

    expect(screen.getByTestId('outer').textContent).toBe('rtl')
    expect(screen.getByTestId('inner').textContent).toBe('ltr')
  })
})
