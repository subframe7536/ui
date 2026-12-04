import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('<Toast.Content />', () => {
  function App() {
    const manager = Toast.useToastManager()
    const { add } = manager
    let count = 0
    return (
      <>
        <button
          type="button"
          onClick={() => {
            count += 1
            add({ title: `toast-${count}`, timeout: 0 })
          }}
        >
          add
        </button>
        <Toast.Viewport data-testid="viewport">
          <For each={manager.toasts}>
            {(toastItem) => (
              <Toast.Root toast={toastItem}>
                <Toast.Content
                  data-testid={`content-${String(toastItem.title)}`}
                  class={(state) =>
                    `${state.expanded ? 'exp' : 'col'}-${state.behind ? 'behind' : 'front'}`
                  }
                >
                  <Toast.Title />
                </Toast.Content>
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </>
    )
  }

  it('marks content behind the frontmost toast with data-behind', () => {
    render(() => (
      <Toast.Provider>
        <App />
      </Toast.Provider>
    ))

    const addButton = screen.getByRole('button', { name: 'add' })
    fireEvent.click(addButton)
    fireEvent.click(addButton)
    flush()

    const newest = screen.getByTestId('content-toast-2')
    const older = screen.getByTestId('content-toast-1')
    expect(newest.hasAttribute('data-behind')).toBe(false)
    expect(older.getAttribute('data-behind')).toBe('')
    expect(newest.className).toBe('col-front')
    expect(older.className).toBe('col-behind')
  })

  it('reflects the expanded state when the viewport is hovered', () => {
    render(() => (
      <Toast.Provider>
        <App />
      </Toast.Provider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'add' }))
    flush()

    const content = screen.getByTestId('content-toast-1')
    expect(content.hasAttribute('data-expanded')).toBe(false)

    fireEvent.mouseEnter(screen.getByTestId('viewport'))
    flush()
    expect(content.getAttribute('data-expanded')).toBe('')
    expect(content.className).toBe('exp-front')
  })

  it('supports render prop (string tag + function) and throws outside Toast.Root', () => {
    const toast: Toast.Root.ToastObject = { id: 't1', title: 'Title' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast}>
            <Toast.Content data-testid="c-tag" render="section">
              Tag
            </Toast.Content>
            <Toast.Content
              data-testid="c-fn"
              render={(props, state) => <article {...props} data-exp={String(state.expanded)} />}
            >
              Fn
            </Toast.Content>
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    expect(screen.getByTestId('c-tag').tagName).toBe('SECTION')
    const fnEl = screen.getByTestId('c-fn')
    expect(fnEl.tagName).toBe('ARTICLE')
    expect(fnEl.getAttribute('data-exp')).toBe('false')

    expect(() => render(() => <Toast.Content>Orphan</Toast.Content>)).toThrow(
      /ToastRootContext is missing/,
    )
  })
})
