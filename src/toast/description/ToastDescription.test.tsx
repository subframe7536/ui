import { cleanup, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('<Toast.Description />', () => {
  it('renders a paragraph from toast.description and links aria-describedby on Toast.Root', () => {
    const toast: Toast.Root.ToastObject = {
      id: 't1',
      title: 'Title',
      description: 'Default description',
      type: 'info',
    }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast} data-testid="root">
            <Toast.Description data-testid="desc" />
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const desc = screen.getByTestId('desc')
    expect(desc.tagName).toBe('P')
    expect(desc.textContent).toBe('Default description')
    expect(desc.getAttribute('data-type')).toBe('info')
    expect(desc.id).not.toBe('')
    expect(screen.getByTestId('root').getAttribute('aria-describedby')).toBe(desc.id)
  })

  it('prefers explicit children and omits rendering when empty', () => {
    const emptyToast: Toast.Root.ToastObject = { id: 'empty' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={emptyToast} data-testid="root-empty">
            <Toast.Description data-testid="desc-empty" />
          </Toast.Root>
          <Toast.Root toast={{ id: 'custom', description: 'Fallback' }} data-testid="root-custom">
            <Toast.Description id="my-desc" data-testid="desc-custom">
              Explicit child
            </Toast.Description>
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    expect(screen.queryByTestId('desc-empty')).toBeNull()
    expect(screen.getByTestId('root-empty').getAttribute('aria-describedby')).toBeNull()

    const custom = screen.getByTestId('desc-custom')
    expect(custom.textContent).toBe('Explicit child')
    expect(custom.id).toBe('my-desc')
    expect(screen.getByTestId('root-custom').getAttribute('aria-describedby')).toBe('my-desc')
  })

  it('supports function class/style, render prop (tag + function), and throws outside Toast.Root', () => {
    const toast: Toast.Root.ToastObject = { id: 't2', type: 'error', description: 'Oops' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast}>
            <Toast.Description
              data-testid="desc-tag"
              render="span"
              class={(state) => `d-${state.type}`}
              style={(state) => ({ opacity: state.type === 'error' ? '0.9' : '1' })}
            />
            <Toast.Description
              data-testid="desc-fn"
              render={(props, state) => <div {...props} data-state-type={state.type} />}
            />
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const tagEl = screen.getByTestId('desc-tag')
    expect(tagEl.tagName).toBe('SPAN')
    expect(tagEl.className).toBe('d-error')
    expect(tagEl.style.opacity).toBe('0.9')

    const fnEl = screen.getByTestId('desc-fn')
    expect(fnEl.tagName).toBe('DIV')
    expect(fnEl.getAttribute('data-state-type')).toBe('error')

    expect(() => render(() => <Toast.Description>Orphan</Toast.Description>)).toThrow(
      /ToastRootContext is missing/,
    )
  })
})
