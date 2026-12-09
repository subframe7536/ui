import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Pagination } from '..'
import type { PaginationRootActions, PaginationRootChangeEventDetails } from '..'

type OnValueChange = (value: number, eventDetails: PaginationRootChangeEventDetails) => void

function renderPagination(props: Partial<Pagination.Root.Props> & { count?: number } = {}) {
  return render(() => (
    <Pagination.Root count={props.count ?? 10} {...props}>
      <Pagination.List>
        <li>
          <Pagination.Previous>Previous</Pagination.Previous>
        </li>
        <Pagination.Items>
          {(item) => (
            <li>
              <Show
                when={item.type === 'page' ? item : undefined}
                fallback={<Pagination.Ellipsis>…</Pagination.Ellipsis>}
              >
                {(entry) => (
                  <Pagination.Item value={entry().value}>{entry().value}</Pagination.Item>
                )}
              </Show>
            </li>
          )}
        </Pagination.Items>
        <li>
          <Pagination.Next>Next</Pagination.Next>
        </li>
      </Pagination.List>
    </Pagination.Root>
  ))
}

describe('<Pagination.Root />', () => {
  it('renders a nav landmark with default aria-label and page 1 active', () => {
    renderPagination({ count: 5 })

    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    expect(nav.tagName).toBe('NAV')

    const page1 = screen.getByRole('button', { name: '1' })
    expect(page1.getAttribute('aria-current')).toBe('page')
    expect(page1.getAttribute('data-current')).toBe('')

    const prev = screen.getByRole('button', { name: 'Previous' }) as HTMLButtonElement
    expect(prev.disabled).toBe(true)
    expect(prev.getAttribute('data-disabled')).toBe('')

    const next = screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement
    expect(next.disabled).toBe(false)
  })

  it('supports uncontrolled navigation via Item, Previous, and Next', () => {
    const onValueChange = vi.fn<OnValueChange>()
    renderPagination({ count: 5, defaultValue: 2, onValueChange })

    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByRole('button', { name: '3' }).getAttribute('aria-current')).toBe('page')
    expect(onValueChange).toHaveBeenLastCalledWith(
      3,
      expect.objectContaining({ reason: 'trigger-press' }),
    )

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')
    expect(onValueChange).toHaveBeenLastCalledWith(
      2,
      expect.objectContaining({ reason: 'trigger-press' }),
    )

    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(screen.getByRole('button', { name: '5' }).getAttribute('aria-current')).toBe('page')
    expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(true)
    expect(onValueChange).toHaveBeenLastCalledWith(
      5,
      expect.objectContaining({ reason: 'item-press' }),
    )
  })

  it('does not call onValueChange when clicking the already active page', () => {
    const onValueChange = vi.fn<OnValueChange>()
    renderPagination({ count: 5, defaultValue: 2, onValueChange })

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports controlled value and onValueChange', () => {
    const [value, setValue] = createSignal(2)
    render(() => (
      <Pagination.Root count={5} value={value()} onValueChange={(next) => setValue(next)}>
        <Pagination.List>
          <li>
            <Pagination.Previous>Previous</Pagination.Previous>
          </li>
          <Pagination.Items>
            {(item) => (
              <Show when={item.type === 'page' ? item : undefined}>
                {(entry) => (
                  <li>
                    <Pagination.Item value={entry().value}>{entry().value}</Pagination.Item>
                  </li>
                )}
              </Show>
            )}
          </Pagination.Items>
          <li>
            <Pagination.Next>Next</Pagination.Next>
          </li>
        </Pagination.List>
      </Pagination.Root>
    ))

    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(value()).toBe(5)
    expect(screen.getByRole('button', { name: '5' }).getAttribute('aria-current')).toBe('page')
  })

  it('cancels page change when eventDetails.cancel() is called', () => {
    const onValueChange = vi.fn<OnValueChange>((_next, details) => {
      details.cancel()
    })
    renderPagination({ count: 5, defaultValue: 1, onValueChange })

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: '1' }).getAttribute('aria-current')).toBe('page')
  })

  it('skips internal navigation when event.preventBaseUIHandler() is called', () => {
    const onValueChange = vi.fn<OnValueChange>()
    render(() => (
      <Pagination.Root count={5} defaultValue={1} onValueChange={onValueChange}>
        <Pagination.List>
          <li>
            <Pagination.Item
              value={2}
              onClick={(event) => {
                event.preventBaseUIHandler()
              }}
            >
              2
            </Pagination.Item>
          </li>
        </Pagination.List>
      </Pagination.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('disables all controls and items when Root is disabled', () => {
    const onValueChange = vi.fn<OnValueChange>()
    renderPagination({ count: 5, defaultValue: 3, disabled: true, onValueChange })

    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    expect(nav.getAttribute('data-disabled')).toBe('')

    for (const button of screen.getAllByRole('button') as Array<HTMLButtonElement>) {
      expect(button.disabled).toBe(true)
      expect(button.getAttribute('data-disabled')).toBe('')
    }

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('button', { name: '4' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports imperative navigation via actionsRef', () => {
    let actions: PaginationRootActions | undefined
    const onValueChange = vi.fn<OnValueChange>()
    renderPagination({
      count: 6,
      defaultValue: 1,
      onValueChange,
      actionsRef: (a) => {
        actions = a
      },
    })

    actions?.goToPage(4)
    flush()
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
    expect(onValueChange).toHaveBeenLastCalledWith(
      4,
      expect.objectContaining({ reason: 'imperative-action' }),
    )

    actions?.previous()
    flush()
    expect(screen.getByRole('button', { name: '3' }).getAttribute('aria-current')).toBe('page')

    actions?.next()
    flush()
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
  })

  it('clamps active value when count decreases dynamically', () => {
    const [count, setCount] = createSignal(10)
    render(() => (
      <Pagination.Root count={count()} defaultValue={8}>
        <Pagination.List>
          <Pagination.Items>
            {(item) => (
              <Show when={item.type === 'page' ? item : undefined}>
                {(entry) => (
                  <li>
                    <Pagination.Item value={entry().value}>{entry().value}</Pagination.Item>
                  </li>
                )}
              </Show>
            )}
          </Pagination.Items>
        </Pagination.List>
      </Pagination.Root>
    ))

    expect(screen.getByRole('button', { name: '8' }).getAttribute('aria-current')).toBe('page')

    setCount(4)
    flush()
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
  })

  it('renders ellipses with aria-hidden="true" and respects boundaryCount / fixedItems', () => {
    const { container } = renderPagination({
      count: 10,
      defaultValue: 5,
      siblingCount: 1,
      boundaryCount: 1,
      fixedItems: true,
    })

    const ellipses = container.querySelectorAll('span[aria-hidden="true"]')
    expect(ellipses).toHaveLength(2)
  })

  it('supports function class, style, ref, and render prop on Root', () => {
    let navEl: HTMLElement | undefined
    render(() => (
      <Pagination.Root
        count={5}
        defaultValue={2}
        ref={(el) => {
          navEl = el
        }}
        class={(state) => `page-${state.value}`}
        style={(state) => ({ '--page': String(state.value) })}
        render={(props) => <div data-testid="custom-nav" {...props} />}
      >
        <Pagination.List />
      </Pagination.Root>
    ))

    const customNav = screen.getByTestId('custom-nav')
    expect(navEl).toBe(customNav)
    expect(customNav.classList.contains('page-2')).toBe(true)
    expect(customNav.style.getPropertyValue('--page')).toBe('2')
  })
})
