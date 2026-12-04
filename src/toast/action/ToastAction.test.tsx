import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('<Toast.Action />', () => {
  it('renders action button from actionProps, forwards props, and invokes onClick', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>()

    function App() {
      const manager = Toast.useToastManager()
      const { add } = manager
      return (
        <>
          <Toast.Viewport>
            <For each={manager.toasts}>
              {(toast) => (
                <Toast.Root toast={toast}>
                  <Toast.Action data-testid="action" />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
          <button
            type="button"
            onClick={() =>
              add({
                title: 'Saved',
                type: 'success',
                actionProps: {
                  id: 'undo-btn',
                  children: 'Undo',
                  onClick,
                },
              })
            }
          >
            add
          </button>
        </>
      )
    }

    render(() => (
      <Toast.Provider>
        <App />
      </Toast.Provider>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'add' }))
    flush()

    const action = screen.getByTestId('action')
    expect(action.tagName).toBe('BUTTON')
    expect(action.id).toBe('undo-btn')
    expect(action.textContent).toBe('Undo')
    expect(action.getAttribute('data-type')).toBe('success')

    fireEvent.click(action)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not render when there are no children and no actionProps.children', () => {
    const toast: Toast.Root.ToastObject = { id: 'empty', title: 'No action' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast}>
            <Toast.Action data-testid="action" />
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    expect(screen.queryByTestId('action')).toBeNull()
  })

  it('supports disabled state, function class/style, and render prop (tag + function)', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>()
    const toast: Toast.Root.ToastObject = { id: 't1', type: 'warning' }

    render(() => (
      <Toast.Provider>
        <Toast.Viewport>
          <Toast.Root toast={toast}>
            <Toast.Action
              data-testid="action-disabled"
              disabled
              onClick={onClick}
              class={(state) => `act-${state.type}`}
              style={(state) => ({ opacity: state.type === 'warning' ? '0.5' : '1' })}
            >
              Disabled
            </Toast.Action>
            <Toast.Action data-testid="action-span" render="span">
              Span Action
            </Toast.Action>
            <Toast.Action
              data-testid="action-fn"
              render={(props, state) => <a {...props} data-state-type={state.type} />}
            >
              Fn Action
            </Toast.Action>
          </Toast.Root>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const disabledBtn = screen.getByTestId('action-disabled') as HTMLButtonElement
    expect(disabledBtn.disabled).toBe(true)
    expect(disabledBtn.getAttribute('data-disabled')).toBe('')
    expect(disabledBtn.className).toBe('act-warning')
    expect(disabledBtn.style.opacity).toBe('0.5')
    fireEvent.click(disabledBtn)
    expect(onClick).not.toHaveBeenCalled()

    const spanAction = screen.getByTestId('action-span')
    expect(spanAction.tagName).toBe('SPAN')
    expect(spanAction.getAttribute('role')).toBe('button')

    const fnAction = screen.getByTestId('action-fn')
    expect(fnAction.tagName).toBe('A')
    expect(fnAction.getAttribute('data-state-type')).toBe('warning')
  })

  it('throws when rendered outside Toast.Root', () => {
    expect(() => render(() => <Toast.Action>Undo</Toast.Action>)).toThrow(
      /ToastRootContext is missing/,
    )
  })
})
