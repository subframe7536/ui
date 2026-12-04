import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Toast } from '../index'

describe('toast.Root, Content, Title, Description, Action, Close', () => {
  it('sets dialog/alertdialog ARIA roles, aria-labelledby, aria-describedby, and conditional rendering', () => {
    const manager = Toast.createToastManager()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <Toast.Viewport>
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Root toast={toast} data-testid={`root-${toast.id}`}>
                <Toast.Content data-testid={`content-${toast.id}`}>
                  <Toast.Title data-testid={`title-${toast.id}`} />
                  <Toast.Description data-testid={`desc-${toast.id}`} />
                  <Toast.Action data-testid={`action-${toast.id}`} />
                  <Toast.Close data-testid={`close-${toast.id}`}>Dismiss</Toast.Close>
                </Toast.Content>
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    const onAction = vi.fn<(...args: Array<any>) => any>()
    manager.add({
      id: 'low',
      title: 'Low Priority',
      description: 'Some details',
      priority: 'low',
      actionProps: { children: 'Undo', onClick: onAction },
    })
    manager.add({
      id: 'high',
      title: 'High Priority',
      priority: 'high',
    })
    flush()

    const lowRoot = screen.getByTestId('root-low')
    const lowTitle = screen.getByTestId('title-low')
    const lowDesc = screen.getByTestId('desc-low')
    const lowAction = screen.getByTestId('action-low')

    expect(lowRoot.getAttribute('role')).toBe('dialog')
    expect(lowRoot.getAttribute('aria-modal')).toBe('false')
    expect(lowRoot.getAttribute('aria-labelledby')).toBe(lowTitle.id)
    expect(lowRoot.getAttribute('aria-describedby')).toBe(lowDesc.id)
    expect(lowRoot.hasAttribute('aria-hidden')).toBe(false)

    // Action button merges actionProps and fires onClick
    expect(lowAction.textContent).toBe('Undo')
    fireEvent.click(lowAction)
    expect(onAction).toHaveBeenCalledTimes(1)

    // High priority toast uses alertdialog and aria-hidden when unfocused
    const highRoot = screen.getByTestId('root-high')
    expect(highRoot.getAttribute('role')).toBe('alertdialog')
    expect(highRoot.getAttribute('aria-hidden')).toBe('true')
    // No description or actionProps on high toast -> those parts should not render
    expect(screen.queryByTestId('desc-high')).toBeNull()
    expect(screen.queryByTestId('action-high')).toBeNull()

    // Content behind state: newest ('high') is index 0, 'low' is behind (index 1)
    expect(screen.getByTestId('content-high').hasAttribute('data-behind')).toBe(false)
    expect(screen.getByTestId('content-low').getAttribute('data-behind')).toBe('')

    // Close button closes the toast
    fireEvent.click(screen.getByTestId('close-high'))
    expect(screen.queryByTestId('root-high')).toBeNull()
    expect(screen.getByTestId('content-low').hasAttribute('data-behind')).toBe(false)
  })

  it('supports swipe-to-dismiss beyond threshold and snaps back below threshold', () => {
    const manager = Toast.createToastManager()
    const onClose = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <Toast.Viewport>
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Root
                toast={toast}
                swipeDirection={['right', 'down']}
                data-testid={`root-${toast.id}`}
              >
                <Toast.Title />
                <button type="button" data-testid="ignore-btn">
                  Btn
                </button>
                <span data-base-ui-swipe-ignore="" data-testid="ignore-attr">
                  Ignored
                </span>
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    manager.add({ id: 'swipe1', title: 'Swipe Me', onClose })
    flush()

    const root = screen.getByTestId('root-swipe1')

    // Interactive elements ignore swipe
    fireEvent.pointerDown(screen.getByTestId('ignore-btn'), {
      button: 0,
      pointerId: 1,
      clientX: 0,
      clientY: 0,
    })
    expect(root.hasAttribute('data-swiping')).toBe(false)

    fireEvent.pointerDown(screen.getByTestId('ignore-attr'), {
      button: 0,
      pointerId: 2,
      clientX: 0,
      clientY: 0,
    })
    expect(root.hasAttribute('data-swiping')).toBe(false)

    // Short swipe (< 40px) does not dismiss
    fireEvent.pointerDown(root, { button: 0, pointerId: 3, clientX: 0, clientY: 0 })
    expect(root.getAttribute('data-swiping')).toBe('')
    fireEvent.pointerMove(root, { pointerId: 3, clientX: 0, clientY: 0 })
    fireEvent.pointerMove(root, { pointerId: 3, clientX: 20, clientY: 0 })
    expect(root.getAttribute('data-swipe-direction')).toBe('right')
    fireEvent.pointerUp(root, { pointerId: 3, clientX: 20, clientY: 0 })
    expect(root.hasAttribute('data-swiping')).toBe(false)
    expect(onClose).not.toHaveBeenCalled()

    // Full swipe (> 40px) dismisses toast
    fireEvent.pointerDown(root, { button: 0, pointerId: 4, clientX: 0, clientY: 0 })
    fireEvent.pointerMove(root, { pointerId: 4, clientX: 0, clientY: 0 })
    fireEvent.pointerMove(root, { pointerId: 4, clientX: 80, clientY: 0 })
    fireEvent.pointerUp(root, { pointerId: 4, clientX: 80, clientY: 0 })
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByTestId('root-swipe1')).toBeNull()
  })

  it('closes focused toast on Escape key', () => {
    const manager = Toast.createToastManager()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <Toast.Viewport>
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Root toast={toast} data-testid="esc-toast">
                <Toast.Title />
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    manager.add({ id: 'esc1', title: 'Press Escape' })
    flush()

    const root = screen.getByTestId('esc-toast')
    root.focus()
    fireEvent.keyDown(root, { key: 'Escape' })
    expect(screen.queryByTestId('esc-toast')).toBeNull()
  })

  it('supports render prop (function with reactive state and string tag) and functional class', () => {
    const manager = Toast.createToastManager()

    render(() => (
      <Toast.Provider toastManager={manager} timeout={0}>
        <Toast.Viewport data-testid="vp">
          <For each={Toast.useToastManager().toasts}>
            {(toast) => (
              <Toast.Root
                toast={toast}
                class={(state) => (state.expanded ? 'is-expanded' : 'is-collapsed')}
                render={(props, state) => (
                  <section
                    {...props}
                    data-testid="custom-root"
                    data-custom-type={state.type ?? 'none'}
                  />
                )}
              >
                <Toast.Title render="h3" data-testid="custom-title" />
              </Toast.Root>
            )}
          </For>
        </Toast.Viewport>
      </Toast.Provider>
    ))

    manager.add({ id: 'r1', title: 'Rendered', type: 'warning' })
    flush()

    const root = screen.getByTestId('custom-root')
    expect(root.tagName).toBe('SECTION')
    expect(root.getAttribute('data-custom-type')).toBe('warning')
    expect(root.classList.contains('is-collapsed')).toBe(true)

    const title = screen.getByTestId('custom-title')
    expect(title.tagName).toBe('H3')

    fireEvent.mouseEnter(screen.getByTestId('vp'))
    expect(root.classList.contains('is-expanded')).toBe(true)
  })
})
