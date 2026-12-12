import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Pagination } from '..'
import type { PaginationRootActions, PaginationRootChangeEventDetails } from '..'

type OnPageChange = (page: number, eventDetails: PaginationRootChangeEventDetails) => void
type OnPageSizeChange = (pageSize: number, eventDetails: PaginationRootChangeEventDetails) => void

function renderPagination(props: Partial<Pagination.Root.Props> & { total?: number } = {}) {
  return render(() => (
    <Pagination.Root total={props.total ?? 100} {...props}>
      <Pagination.List>
        <Pagination.Previous>Previous</Pagination.Previous>
        <Pagination.Items>
          {(item) => (
            <Show
              when={item.type === 'page' ? item : undefined}
              fallback={<Pagination.Ellipsis>…</Pagination.Ellipsis>}
            >
              {(entry) => <Pagination.Item page={entry().page}>{entry().page}</Pagination.Item>}
            </Show>
          )}
        </Pagination.Items>
        <Pagination.Next>Next</Pagination.Next>
      </Pagination.List>
    </Pagination.Root>
  ))
}

describe('<Pagination.Root />', () => {
  it('renders a nav landmark with default aria-label and page 1 active', () => {
    renderPagination({ total: 50 })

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
    const onPageChange = vi.fn<OnPageChange>()
    renderPagination({ total: 50, defaultPage: 2, onPageChange })

    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByRole('button', { name: '3' }).getAttribute('aria-current')).toBe('page')
    expect(onPageChange).toHaveBeenLastCalledWith(
      3,
      expect.objectContaining({ reason: 'trigger-press' }),
    )

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')
    expect(onPageChange).toHaveBeenLastCalledWith(
      2,
      expect.objectContaining({ reason: 'trigger-press' }),
    )

    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(screen.getByRole('button', { name: '5' }).getAttribute('aria-current')).toBe('page')
    expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(true)
    expect(onPageChange).toHaveBeenLastCalledWith(
      5,
      expect.objectContaining({ reason: 'item-press' }),
    )
  })

  it('does not call onPageChange when clicking the already active page', () => {
    const onPageChange = vi.fn<OnPageChange>()
    renderPagination({ total: 50, defaultPage: 2, onPageChange })

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('supports controlled page and onPageChange', () => {
    const [page, setPage] = createSignal(2)
    render(() => (
      <Pagination.Root total={50} page={page()} onPageChange={(next) => setPage(next)}>
        <Pagination.List>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Items>
            {(item) => (
              <Show when={item.type === 'page' ? item : undefined}>
                {(entry) => <Pagination.Item page={entry().page}>{entry().page}</Pagination.Item>}
              </Show>
            )}
          </Pagination.Items>
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.List>
      </Pagination.Root>
    ))

    expect(screen.getByRole('button', { name: '2' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: '5' }))
    expect(page()).toBe(5)
    expect(screen.getByRole('button', { name: '5' }).getAttribute('aria-current')).toBe('page')
  })

  it('computes totalPages from total and pageSize and fires onPageSizeChange via actionsRef', () => {
    let actions: PaginationRootActions | undefined
    const onPageSizeChange = vi.fn<OnPageSizeChange>()
    renderPagination({
      total: 100,
      defaultPage: 8,
      defaultPageSize: 10,
      onPageSizeChange,
      actionsRef: (a) => {
        actions = a
      },
    })

    expect(screen.getByRole('button', { name: '8' }).getAttribute('aria-current')).toBe('page')

    actions?.setPageSize(25)
    flush()
    expect(onPageSizeChange).toHaveBeenCalledWith(
      25,
      expect.objectContaining({ reason: 'imperative-action' }),
    )
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
  })

  it('cancels page change when eventDetails.cancel() is called', () => {
    const onPageChange = vi.fn<OnPageChange>((_next, details) => {
      details.cancel()
    })
    renderPagination({ total: 50, defaultPage: 1, onPageChange })

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onPageChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: '1' }).getAttribute('aria-current')).toBe('page')
  })

  it('skips internal navigation when event.preventBaseUIHandler() is called', () => {
    const onPageChange = vi.fn<OnPageChange>()
    render(() => (
      <Pagination.Root total={50} defaultPage={1} onPageChange={onPageChange}>
        <Pagination.List>
          <Pagination.Item
            page={2}
            onClick={(event) => {
              event.preventBaseUIHandler()
            }}
          >
            2
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('disables all controls and items when Root is disabled', () => {
    const onPageChange = vi.fn<OnPageChange>()
    renderPagination({ total: 50, defaultPage: 3, disabled: true, onPageChange })

    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    expect(nav.getAttribute('data-disabled')).toBe('')

    for (const button of screen.getAllByRole('button') as Array<HTMLButtonElement>) {
      expect(button.disabled).toBe(true)
      expect(button.getAttribute('data-disabled')).toBe('')
    }

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    fireEvent.click(screen.getByRole('button', { name: '4' }))
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('supports imperative navigation via actionsRef', () => {
    let actions: PaginationRootActions | undefined
    const onPageChange = vi.fn<OnPageChange>()
    renderPagination({
      total: 60,
      defaultPage: 1,
      onPageChange,
      actionsRef: (a) => {
        actions = a
      },
    })

    actions?.goToPage(4)
    flush()
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
    expect(onPageChange).toHaveBeenLastCalledWith(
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

  it('clamps active page when total decreases dynamically', () => {
    const [total, setTotal] = createSignal(100)
    render(() => (
      <Pagination.Root total={total()} defaultPage={8}>
        <Pagination.List>
          <Pagination.Items>
            {(item) => (
              <Show when={item.type === 'page' ? item : undefined}>
                {(entry) => <Pagination.Item page={entry().page}>{entry().page}</Pagination.Item>}
              </Show>
            )}
          </Pagination.Items>
        </Pagination.List>
      </Pagination.Root>
    ))

    expect(screen.getByRole('button', { name: '8' }).getAttribute('aria-current')).toBe('page')

    setTotal(40)
    flush()
    expect(screen.getByRole('button', { name: '4' }).getAttribute('aria-current')).toBe('page')
  })

  it('renders anchor elements with resolved hrefs when getHref is provided', () => {
    const onPageChange = vi.fn<OnPageChange>()
    renderPagination({
      total: 50,
      defaultPage: 1,
      getHref: (page) => `#page-${page}`,
      onPageChange,
    })

    const prev = screen.getByRole('link', { name: 'Previous' })
    expect(prev.tagName).toBe('A')
    expect(prev.getAttribute('href')).toBeNull()
    expect(prev.getAttribute('aria-disabled')).toBe('true')
    expect(prev.getAttribute('data-disabled')).toBe('')

    const next = screen.getByRole('link', { name: 'Next' })
    expect(next.tagName).toBe('A')
    expect(next.getAttribute('href')).toBe('#page-2')

    const page3 = screen.getByRole('link', { name: '3' })
    expect(page3.tagName).toBe('A')
    expect(page3.getAttribute('href')).toBe('#page-3')

    // Modified click (e.g. Ctrl+Click to open in a new tab) should not mutate active page
    fireEvent.click(page3, { ctrlKey: true })
    expect(onPageChange).not.toHaveBeenCalled()

    // Normal click updates active page
    fireEvent.click(page3)
    expect(onPageChange).toHaveBeenCalledWith(3, expect.objectContaining({ reason: 'item-press' }))
    expect(screen.getByRole('link', { name: 'Previous' }).getAttribute('href')).toBe('#page-2')
    expect(screen.getByRole('link', { name: 'Next' }).getAttribute('href')).toBe('#page-4')
  })

  it('renders ellipses with aria-hidden="true" and respects boundaryCount', () => {
    const { container } = renderPagination({
      total: 100,
      defaultPage: 5,
      siblingCount: 1,
      boundaryCount: 1,
    })

    const ellipses = container.querySelectorAll('span[aria-hidden="true"]')
    expect(ellipses).toHaveLength(2)
  })

  it('supports function class, style, ref, and render prop on Root', () => {
    let navEl: HTMLElement | undefined
    render(() => (
      <Pagination.Root
        total={50}
        defaultPage={2}
        ref={(el) => {
          navEl = el
        }}
        class={(state) => `page-${state.page}-of-${state.totalPages}`}
        style={(state) => ({ '--page': String(state.page) })}
        render={(props) => <div data-testid="custom-nav" {...props} />}
      >
        <Pagination.List />
      </Pagination.Root>
    ))

    const customNav = screen.getByTestId('custom-nav')
    expect(navEl).toBe(customNav)
    expect(customNav.classList.contains('page-2-of-5')).toBe(true)
    expect(customNav.style.getPropertyValue('--page')).toBe('2')
  })

  it('preserves page button DOM identity, focus, and reactive indices across range updates', () => {
    render(() => (
      <Pagination.Root defaultPage={1} total={200} pageSize={10} siblingCount={1} boundaryCount={1}>
        <Pagination.Items>
          {(item, index) => {
            if (item.type === 'ellipsis') {
              return (
                <Pagination.Ellipsis
                  data-testid={`ellipsis-${item.position}`}
                  data-index={index()}
                />
              )
            }
            return (
              <Pagination.Item
                page={item.page}
                data-testid={`page-${item.page}`}
                data-index={index()}
              >
                {item.page}
              </Pagination.Item>
            )
          }}
        </Pagination.Items>
      </Pagination.Root>
    ))

    const page4Before = screen.getByTestId('page-4')
    const page5Before = screen.getByTestId('page-5')
    expect(page4Before.getAttribute('data-index')).toBe('3')
    expect(page5Before.getAttribute('data-index')).toBe('4')

    page5Before.focus()
    expect(document.activeElement).toBe(page5Before)

    // Clicking page 5 shifts [1, 2, 3, 4, 5, ..., 20] -> [1, ..., 4, 5, 6, ..., 20].
    // Retained buttons keep their DOM identity and focus while their reactive indices update.
    fireEvent.click(page5Before)
    flush()

    const page4After = screen.getByTestId('page-4')
    const page5After = screen.getByTestId('page-5')
    expect(page4After).toBe(page4Before)
    expect(page5After).toBe(page5Before)
    expect(document.activeElement).toBe(page5Before)
    expect(page4After.getAttribute('data-index')).toBe('2')
    expect(page5After.getAttribute('data-index')).toBe('3')
    expect(screen.getByTestId('ellipsis-start').getAttribute('data-index')).toBe('1')
    expect(screen.getByTestId('ellipsis-end').getAttribute('data-index')).toBe('5')
  })
})
