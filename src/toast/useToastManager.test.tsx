import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useToastManager } from './useToastManager'

import { Toast } from './index'

function ToastList() {
  const manager = useToastManager()
  return (
    <For each={manager.toasts}>
      {(toast) => (
        <Toast.Root toast={toast} data-testid="root">
          <Toast.Title data-testid="title" />
          <Toast.Description data-testid="description" />
          <Toast.Close aria-label="close-press" />
        </Toast.Root>
      )}
    </For>
  )
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('useToastManager', () => {
  it('throws when called outside Toast.Provider', () => {
    function InvalidConsumer() {
      useToastManager()
      return null
    }
    expect(() => render(() => <InvalidConsumer />)).toThrow(
      'Base UI: useToastManager must be used within <Toast.Provider>.',
    )
  })

  it('adds, updates, and auto-dismisses toasts with onClose and onRemove callbacks', () => {
    const onClose = vi.fn<(...args: Array<any>) => any>()
    const onRemove = vi.fn<(...args: Array<any>) => any>()

    function Controls() {
      const manager = useToastManager()
      const { add, update } = manager
      let id = ''
      return (
        <div>
          <button
            type="button"
            onClick={() => {
              id = add({ title: 'initial', timeout: 1000, onClose, onRemove })
            }}
          >
            add
          </button>
          <button
            type="button"
            onClick={() => {
              update(id, { title: 'updated' })
            }}
          >
            update
          </button>
          <For each={manager.toasts}>
            {(t) => <div data-testid="update-key">{String(t.updateKey)}</div>}
          </For>
        </div>
      )
    }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
        <Controls />
      </Toast.Provider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'add' }))
    flush()
    expect(screen.getByTestId('title').textContent).toBe('initial')
    expect(screen.getByTestId('update-key').textContent).toBe('0')

    fireEvent.click(screen.getByRole('button', { name: 'update' }))
    flush()
    expect(screen.getByTestId('title').textContent).toBe('updated')
    expect(screen.getByTestId('update-key').textContent).toBe('1')

    vi.advanceTimersByTime(1000)
    flush()
    expect(screen.queryByTestId('root')).toBeNull()
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('keeps multiple providers isolated when one updates', () => {
    function ProviderPanel(props: { label: string; title: string }) {
      const manager = useToastManager()
      const { add, update } = manager
      let id = ''
      return (
        <div>
          <Toast.Viewport>
            <For each={manager.toasts}>
              {(toast) => (
                <Toast.Root toast={toast}>
                  <Toast.Title />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
          <button
            type="button"
            onClick={() => {
              id = add({ title: props.title, timeout: 0 })
            }}
          >
            add {props.label}
          </button>
          <button
            type="button"
            onClick={() => {
              update(id, { title: `${props.title} updated` })
            }}
          >
            update {props.label}
          </button>
        </div>
      )
    }

    render(() => (
      <>
        <Toast.Provider>
          <ProviderPanel label="first" title="First toast" />
        </Toast.Provider>
        <Toast.Provider>
          <ProviderPanel label="second" title="Second toast" />
        </Toast.Provider>
      </>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'add first' }))
    fireEvent.click(screen.getByRole('button', { name: 'add second' }))
    flush()

    fireEvent.click(screen.getByRole('button', { name: 'update first' }))
    flush()

    expect(screen.getByText('First toast updated')).toBeTruthy()
    expect(screen.getByText('Second toast')).toBeTruthy()
    expect(screen.queryByText('Second toast updated')).toBeNull()
  })

  it('applies high priority ARIA attributes and supports closing all toasts', () => {
    function Controls() {
      const { add, close } = useToastManager()
      return (
        <div>
          <button
            type="button"
            onClick={() => add({ title: 'urgent', priority: 'high', timeout: 0 })}
          >
            add high
          </button>
          <button type="button" onClick={() => close()}>
            close all
          </button>
        </div>
      )
    }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
        <Controls />
      </Toast.Provider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'add high' }))
    flush()

    const root = screen.getByTestId('root')
    expect(root.getAttribute('role')).toBe('alertdialog')
    expect(root.getAttribute('aria-modal')).toBe('false')
    expect(screen.getByRole('alert').getAttribute('aria-atomic')).toBe('true')

    fireEvent.click(screen.getByRole('button', { name: 'close all' }))
    flush()

    expect(screen.queryByTestId('root')).toBeNull()
  })

  it('handles promise() with function options and pauses timer on hover', async () => {
    function Controls() {
      const { promise } = useToastManager()
      return (
        <button
          type="button"
          onClick={() => {
            promise(
              new Promise<string>((resolve) => {
                setTimeout(() => resolve('saved'), 500)
              }),
              {
                loading: 'saving',
                success: (val) => ({ description: `result:${val}`, timeout: 2000 }),
                error: 'failed',
              },
            )
          }}
        >
          run
        </button>
      )
    }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport data-testid="viewport">
          <ToastList />
        </Toast.Viewport>
        <Controls />
      </Toast.Provider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'run' }))
    flush()
    expect(screen.getByTestId('description').textContent).toBe('saving')

    await vi.advanceTimersByTimeAsync(500)
    flush()
    expect(screen.getByTestId('description').textContent).toBe('result:saved')

    vi.advanceTimersByTime(1000)
    flush()
    fireEvent.mouseEnter(screen.getByTestId('viewport'))
    vi.advanceTimersByTime(5000)
    flush()
    expect(screen.queryByTestId('root')).not.toBeNull()

    fireEvent.mouseLeave(screen.getByTestId('viewport'))
    vi.advanceTimersByTime(1000)
    flush()
    expect(screen.queryByTestId('root')).toBeNull()
  })

  it('tracks and recomputes data-limited when limit prop changes', () => {
    const [limit, setLimit] = createSignal(1)

    function TestList() {
      const manager = useToastManager()
      const { add } = manager
      let count = 0
      return (
        <>
          <For each={manager.toasts}>
            {(t) => (
              <Toast.Root toast={t} data-testid={String(t.title)}>
                <Toast.Title />
              </Toast.Root>
            )}
          </For>
          <button
            type="button"
            onClick={() => {
              count += 1
              add({ title: `toast-${count}`, timeout: 0 })
            }}
          >
            add
          </button>
        </>
      )
    }

    render(() => (
      <Toast.Provider limit={limit()}>
        <Toast.Viewport>
          <TestList />
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const addBtn = screen.getByRole('button', { name: 'add' })
    fireEvent.click(addBtn)
    fireEvent.click(addBtn)
    flush()

    const toast1 = screen.getByTestId('toast-1')
    const toast2 = screen.getByTestId('toast-2')
    expect(toast2.hasAttribute('data-limited')).toBe(false)
    expect(toast1.hasAttribute('data-limited')).toBe(true)

    setLimit(2)
    flush()
    expect(toast1.hasAttribute('data-limited')).toBe(false)

    setLimit(1)
    flush()
    expect(toast1.hasAttribute('data-limited')).toBe(true)
  })
})
