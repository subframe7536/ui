import { cleanup, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('<Toast.Title />', () => {
  it('renders an h2 from toast.title and links aria-labelledby on Toast.Root', () => {
    const toast: Toast.Root.ToastObject = {
      id: 't1',
      title: 'Toast Heading',
      type: 'success',
    }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast} data-testid="root">
            <Toast.Title data-testid="title" />
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const title = screen.getByTestId('title')
    expect(title.tagName).toBe('H2')
    expect(title.textContent).toBe('Toast Heading')
    expect(title.getAttribute('data-type')).toBe('success')
    expect(title.id).not.toBe('')
    expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe(title.id)
  })

  it('prefers explicit children and omits rendering when empty', () => {
    const emptyToast: Toast.Root.ToastObject = { id: 'empty' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={emptyToast} data-testid="root-empty">
            <Toast.Title data-testid="title-empty" />
          </Toast.Root>
          <Toast.Root toast={{ id: 'custom', title: 'Fallback' }} data-testid="root-custom">
            <Toast.Title id="my-title" data-testid="title-custom">
              Explicit Title
            </Toast.Title>
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    expect(screen.queryByTestId('title-empty')).toBeNull()
    expect(screen.getByTestId('root-empty').getAttribute('aria-labelledby')).toBeNull()

    const custom = screen.getByTestId('title-custom')
    expect(custom.textContent).toBe('Explicit Title')
    expect(custom.id).toBe('my-title')
    expect(screen.getByTestId('root-custom').getAttribute('aria-labelledby')).toBe('my-title')
  })

  it('supports function class/style, render prop (tag + function), and throws outside Toast.Root', () => {
    const toast: Toast.Root.ToastObject = { id: 't2', type: 'warning', title: 'Alert' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast}>
            <Toast.Title
              data-testid="title-tag"
              render="h3"
              class={(state) => `t-${state.type}`}
              style={(state) => ({ opacity: state.type === 'warning' ? '0.85' : '1' })}
            />
            <Toast.Title
              data-testid="title-fn"
              render={(props, state) => <h4 {...props} data-state-type={state.type} />}
            />
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const tagEl = screen.getByTestId('title-tag')
    expect(tagEl.tagName).toBe('H3')
    expect(tagEl.className).toBe('t-warning')
    expect(tagEl.style.opacity).toBe('0.85')

    const fnEl = screen.getByTestId('title-fn')
    expect(fnEl.tagName).toBe('H4')
    expect(fnEl.getAttribute('data-state-type')).toBe('warning')

    expect(() => render(() => <Toast.Title>Orphan</Toast.Title>)).toThrow(
      /ToastRootContext is missing/,
    )
  })
})
