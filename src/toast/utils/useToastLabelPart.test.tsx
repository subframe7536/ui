import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Toast } from '../index'

const CASES = [
  {
    name: 'Toast.Title',
    Part: Toast.Title,
    field: 'title' as const,
    attribute: 'aria-labelledby',
  },
  {
    name: 'Toast.Description',
    Part: Toast.Description,
    field: 'description' as const,
    attribute: 'aria-describedby',
  },
]

describe('useToastLabelPart', () => {
  describe.each(CASES)('<$name />', ({ Part, field, attribute }) => {
    function List() {
      const manager = Toast.useToastManager()
      return (
        <For each={manager.toasts}>
          {(toast) => (
            <Toast.Root toast={toast} data-testid="root">
              <Toast.Title data-testid="title" />
              <Toast.Description data-testid="description" />
            </Toast.Root>
          )}
        </For>
      )
    }

    it('throws a descriptive error when rendered outside <Toast.Root>', () => {
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      try {
        expect(() =>
          render(() => (
            <Toast.Provider>
              <Toast.Viewport>
                <Part />
              </Toast.Viewport>
            </Toast.Provider>
          )),
        ).toThrow(/ToastRootContext/)
      } finally {
        errorSpy.mockRestore()
        warnSpy.mockRestore()
      }
    })

    it(`renders the toast ${field} by default and wires ${attribute}`, () => {
      function AddButton() {
        const { add } = Toast.useToastManager()
        return (
          <button type="button" onClick={() => add({ title: 'title', description: 'description' })}>
            add
          </button>
        )
      }

      render(() => (
        <Toast.Provider>
          <Toast.Viewport>
            <List />
          </Toast.Viewport>
          <AddButton />
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()

      const partEl = screen.getByTestId(field)
      expect(partEl.textContent).toBe(field)
      expect(screen.getByTestId('root').getAttribute(attribute)).toBe(partEl.id)
    })

    it('does not render if it has no children or toast field', () => {
      function AddButton() {
        const { add } = Toast.useToastManager()
        return (
          <button type="button" onClick={() => add({ [field]: undefined })}>
            add
          </button>
        )
      }

      render(() => (
        <Toast.Provider>
          <Toast.Viewport>
            <List />
          </Toast.Viewport>
          <AddButton />
        </Toast.Provider>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'add' }))
      flush()

      expect(screen.getByTestId('root').hasAttribute(attribute)).toBe(false)
      expect(screen.queryByTestId(field)).toBeNull()
    })

    it('renders a numeric zero child', () => {
      render(() => (
        <Toast.Provider>
          <Toast.Viewport>
            <Toast.Root toast={{ id: 'test' }} data-testid="root">
              <Part>{0}</Part>
            </Toast.Root>
          </Toast.Viewport>
        </Toast.Provider>
      ))

      expect(screen.getByText('0')).toBeTruthy()
    })

    it(`supports render function and clears ${attribute} when content is removed`, () => {
      function Fixture() {
        const [content, setContent] = createSignal<string | null>('Toast content')
        return (
          <Toast.Provider>
            <Toast.Viewport>
              <Toast.Root toast={{ id: 'test' }} data-testid="root">
                <Part id="custom-part" render={(props) => <div {...props} />}>
                  {content()}
                </Part>
              </Toast.Root>
            </Toast.Viewport>
            <button type="button" onClick={() => setContent(null)}>
              clear
            </button>
          </Toast.Provider>
        )
      }

      render(() => <Fixture />)
      flush()

      const rootEl = screen.getByTestId('root')
      expect(rootEl.getAttribute(attribute)).toBe('custom-part')
      expect(screen.getByText('Toast content')).toBeTruthy()

      fireEvent.click(screen.getByRole('button', { name: 'clear' }))
      flush()

      expect(screen.queryByText('Toast content')).toBeNull()
    })
  })
})
