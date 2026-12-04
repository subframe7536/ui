import { cleanup, render, screen } from '@solidjs/testing-library'
import { Errored } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

const toast: Toast.Root.ToastObject = {
  id: 'test',
  title: 'Toast title',
}

describe('<Toast.Arrow />', () => {
  it('renders an aria-hidden div mirroring side and align from Toast.Positioner', () => {
    render(() => (
      <Toast.Provider>
        <Toast.Positioner toast={toast} side="bottom" align="start">
          <Toast.Root toast={toast}>
            <Toast.Arrow data-testid="arrow" />
          </Toast.Root>
        </Toast.Positioner>
      </Toast.Provider>
    ))

    const arrow = screen.getByTestId('arrow')
    expect(arrow.tagName).toBe('DIV')
    expect(arrow.getAttribute('aria-hidden')).toBe('true')
    expect(arrow.getAttribute('data-side')).toBe('bottom')
    expect(arrow.getAttribute('data-align')).toBe('start')
    expect(arrow.style.position).toBe('absolute')
  })

  it('supports function class/style, string style, and render prop (tag + function)', () => {
    render(() => (
      <Toast.Provider>
        <Toast.Positioner toast={toast} side="top" align="end">
          <Toast.Root toast={toast}>
            <Toast.Arrow
              data-testid="arrow-fn"
              class={(state) => `${state.side}-${state.align}`}
              style={(state) => ({ opacity: state.side === 'top' ? '1' : '0' })}
            />
            <Toast.Arrow data-testid="arrow-str" style="color: green;" />
            <Toast.Arrow data-testid="arrow-tag" render="span" />
            <Toast.Arrow
              data-testid="arrow-render"
              render={(props, state) => <i {...props} data-custom-align={state.align} />}
            />
          </Toast.Root>
        </Toast.Positioner>
      </Toast.Provider>
    ))

    const fnEl = screen.getByTestId('arrow-fn')
    expect(fnEl.className).toBe('top-end')
    expect(fnEl.style.opacity).toBe('1')

    const strEl = screen.getByTestId('arrow-str')
    expect(strEl.style.position).toBe('absolute')
    expect(strEl.style.color).toBe('green')

    expect(screen.getByTestId('arrow-tag').tagName).toBe('SPAN')
    const renderEl = screen.getByTestId('arrow-render')
    expect(renderEl.tagName).toBe('I')
    expect(renderEl.getAttribute('data-custom-align')).toBe('end')
  })

  it('throws a descriptive error when rendered outside Toast.Positioner', () => {
    let caught: unknown
    render(() => (
      <Toast.Provider>
        <Errored
          fallback={(err) => {
            caught = err()
            return null
          }}
        >
          <Toast.Arrow />
        </Errored>
      </Toast.Provider>
    ))
    expect(caught).toBeInstanceOf(Error)
    expect((caught as Error).message).toContain('ToastPositioner')
  })
})
