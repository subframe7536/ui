import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Toast } from '../index'

afterEach(cleanup)

describe('useToastLabelPart', () => {
  describe('<Toast.Title />', () => {
    it('throws a descriptive error when rendered outside <Toast.Root>', () => {
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      try {
        expect(() =>
          render(() => (
            <Toast.Provider>
              <Toast.Viewport>
                <Toast.Title />
              </Toast.Viewport>
            </Toast.Provider>
          )),
        ).toThrow(/ToastRootContext/)
      } finally {
        errorSpy.mockRestore()
        warnSpy.mockRestore()
      }
    })

    it('renders toast.title by default and wires aria-labelledby on Toast.Root', () => {
      const manager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={manager} timeout={0}>
          <Toast.Viewport>
            <For each={Toast.useToastManager().toasts}>
              {(toast) => (
                <Toast.Root toast={toast} data-testid="root">
                  <Toast.Title data-testid="title" />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      manager.add({ id: 't1', title: 'Saved changes' })
      flush()

      const titleEl = screen.getByTestId('title')
      expect(titleEl.tagName).toBe('H2')
      expect(titleEl.textContent).toBe('Saved changes')
      expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe(titleEl.id)
    })

    it('does not render when neither children nor toast.title is provided', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 't1' }} data-testid="root">
              <Toast.Title data-testid="title" />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.queryByTestId('title')).toBeNull()
      expect(screen.getByTestId('root').hasAttribute('aria-labelledby')).toBe(false)
    })

    it('prefers explicit children over toast.title', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 't1', title: 'From toast' }} data-testid="root">
              <Toast.Title data-testid="title">Explicit title</Toast.Title>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.getByTestId('title').textContent).toBe('Explicit title')
    })

    it('renders numeric zero child', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 't1' }} data-testid="root">
              <Toast.Title data-testid="title">{0}</Toast.Title>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.getByTestId('title').textContent).toBe('0')
    })

    it('supports custom id, data-type, ref forwarding, and function class/style', () => {
      let capturedRef: HTMLHeadingElement | undefined

      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 't1', title: 'Alert', type: 'error' }} data-testid="root">
              <Toast.Title
                id="custom-title-id"
                data-testid="title"
                ref={(el) => {
                  capturedRef = el
                }}
                class={(state) => `title-${state.type}`}
                style={(state) => ({ 'font-weight': state.type === 'error' ? '700' : '400' })}
              />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      flush()
      const titleEl = screen.getByTestId('title')
      expect(capturedRef).toBe(titleEl)
      expect(titleEl.id).toBe('custom-title-id')
      expect(titleEl.getAttribute('data-type')).toBe('error')
      expect(titleEl.className).toBe('title-error')
      expect(titleEl.style.fontWeight).toBe('700')
      expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe('custom-title-id')
    })

    it('clears aria-labelledby when title content is removed dynamically', () => {
      const [content, setContent] = createSignal<string | null>('Initial title')

      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 't1' }} data-testid="root">
              <Toast.Title id="dyn-title">{content()}</Toast.Title>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      flush()
      expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe('dyn-title')

      setContent(null)
      flush()
      expect(screen.getByTestId('root').hasAttribute('aria-labelledby')).toBe(false)
    })

    it('updates rendered text when toast.title changes via manager.update', () => {
      const manager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={manager} timeout={0}>
          <Toast.Viewport>
            <For each={Toast.useToastManager().toasts}>
              {(toast) => (
                <Toast.Root toast={toast}>
                  <Toast.Title data-testid="title" />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const id = manager.add({ title: 'First' })
      flush()
      expect(screen.getByTestId('title').textContent).toBe('First')

      manager.update(id, { title: 'Second' })
      flush()
      expect(screen.getByTestId('title').textContent).toBe('Second')
    })
  })

  describe('<Toast.Description />', () => {
    it('throws a descriptive error when rendered outside <Toast.Root>', () => {
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      try {
        expect(() =>
          render(() => (
            <Toast.Provider>
              <Toast.Viewport>
                <Toast.Description />
              </Toast.Viewport>
            </Toast.Provider>
          )),
        ).toThrow(/ToastRootContext/)
      } finally {
        errorSpy.mockRestore()
        warnSpy.mockRestore()
      }
    })

    it('renders toast.description by default and wires aria-describedby on Toast.Root', () => {
      const manager = Toast.createToastManager()

      render(() => (
        <Toast.Provider toastManager={manager} timeout={0}>
          <Toast.Viewport>
            <For each={Toast.useToastManager().toasts}>
              {(toast) => (
                <Toast.Root toast={toast} data-testid="root">
                  <Toast.Description data-testid="desc" />
                </Toast.Root>
              )}
            </For>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      manager.add({ id: 'd1', description: 'File uploaded' })
      flush()

      const descEl = screen.getByTestId('desc')
      expect(descEl.tagName).toBe('P')
      expect(descEl.textContent).toBe('File uploaded')
      expect(screen.getByTestId('root').getAttribute('aria-describedby')).toBe(descEl.id)
    })

    it('does not render when neither children nor toast.description is provided', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'd1' }} data-testid="root">
              <Toast.Description data-testid="desc" />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.queryByTestId('desc')).toBeNull()
      expect(screen.getByTestId('root').hasAttribute('aria-describedby')).toBe(false)
    })

    it('prefers explicit children over toast.description', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'd1', description: 'From toast' }} data-testid="root">
              <Toast.Description data-testid="desc">Explicit description</Toast.Description>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.getByTestId('desc').textContent).toBe('Explicit description')
    })

    it('renders numeric zero child', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'd1' }} data-testid="root">
              <Toast.Description data-testid="desc">{0}</Toast.Description>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.getByTestId('desc').textContent).toBe('0')
    })

    it('supports custom id, data-type, ref forwarding, and function class/style', () => {
      let capturedRef: HTMLParagraphElement | undefined

      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root
              toast={{ id: 'd1', description: 'Details', type: 'info' }}
              data-testid="root"
            >
              <Toast.Description
                id="custom-desc-id"
                data-testid="desc"
                ref={(el) => {
                  capturedRef = el
                }}
                class={(state) => `desc-${state.type}`}
                style={(state) => ({ opacity: state.type === 'info' ? '0.9' : '1' })}
              />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      flush()
      const descEl = screen.getByTestId('desc')
      expect(capturedRef).toBe(descEl)
      expect(descEl.id).toBe('custom-desc-id')
      expect(descEl.getAttribute('data-type')).toBe('info')
      expect(descEl.className).toBe('desc-info')
      expect(descEl.style.opacity).toBe('0.9')
      expect(screen.getByTestId('root').getAttribute('aria-describedby')).toBe('custom-desc-id')
    })

    it('clears aria-describedby when description content is removed dynamically', () => {
      const [content, setContent] = createSignal<string | null>('Initial desc')

      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'd1' }} data-testid="root">
              <Toast.Description id="dyn-desc">{content()}</Toast.Description>
            </Toast.Root>
          </Toast.Viewport>
          <button type="button" onClick={() => setContent(null)}>
            clear
          </button>
        </Toast.Provider>
      ))

      flush()
      expect(screen.getByTestId('root').getAttribute('aria-describedby')).toBe('dyn-desc')

      fireEvent.click(screen.getByRole('button', { name: 'clear' }))
      flush()
      expect(screen.getByTestId('root').hasAttribute('aria-describedby')).toBe(false)
    })
  })

  describe('prop: render', () => {
    it('renders Toast.Title with a string tag name', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'r1', title: 'Heading' }}>
              <Toast.Title render="h3" data-testid="title" />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const el = screen.getByTestId('title')
      expect(el.tagName).toBe('H3')
      expect(el.textContent).toBe('Heading')
    })

    it('renders Toast.Description with a string tag name', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'r2', description: 'Body' }}>
              <Toast.Description render="div" data-testid="desc" />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      const el = screen.getByTestId('desc')
      expect(el.tagName).toBe('DIV')
      expect(el.textContent).toBe('Body')
    })

    it('renders Toast.Title via a render function receiving props and state', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'r3', title: 'Custom', type: 'success' }} data-testid="root">
              <Toast.Title
                id="fn-title-id"
                render={(props, state) => (
                  <span {...props} data-testid="fn-title" data-state-type={state.type} />
                )}
              />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      flush()
      const el = screen.getByTestId('fn-title')
      expect(el.tagName).toBe('SPAN')
      expect(el.textContent).toBe('Custom')
      expect(el.getAttribute('data-state-type')).toBe('success')
      expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe('fn-title-id')
    })

    it('renders Toast.Description via a render function receiving props and state', () => {
      render(() => (
        <Toast.Provider timeout={0}>
          <Toast.Viewport>
            <Toast.Root
              toast={{ id: 'r4', description: 'Custom desc', type: 'warning' }}
              data-testid="root"
            >
              <Toast.Description
                id="fn-desc-id"
                render={(props, state) => (
                  <span {...props} data-testid="fn-desc" data-state-type={state.type} />
                )}
              />
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      flush()
      const el = screen.getByTestId('fn-desc')
      expect(el.tagName).toBe('SPAN')
      expect(el.textContent).toBe('Custom desc')
      expect(el.getAttribute('data-state-type')).toBe('warning')
      expect(screen.getByTestId('root').getAttribute('aria-describedby')).toBe('fn-desc-id')
    })
  })
})
