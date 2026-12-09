import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Pagination } from '..'
import type { PaginationRootChangeEventDetails } from '..'

type OnPageChange = (page: number, eventDetails: PaginationRootChangeEventDetails) => void

describe('<Pagination.Item />', () => {
  it('supports rendering as a link via render prop with nativeButton={false}', () => {
    const onPageChange = vi.fn<OnPageChange>()
    render(() => (
      <Pagination.Root total={50} defaultPage={1} onPageChange={onPageChange}>
        <Pagination.List>
          <li>
            <Pagination.Item
              page={2}
              nativeButton={false}
              render={(props) => <a {...props} href="#page-2" />}
            >
              2
            </Pagination.Item>
          </li>
        </Pagination.List>
      </Pagination.Root>
    ))

    const link = screen.getByRole('button', { name: '2' })
    expect(link.tagName).toBe('A')
    expect(link.getAttribute('href')).toBe('#page-2')
    expect(link.getAttribute('tabindex')).toBe('0')

    fireEvent.click(link)
    expect(onPageChange).toHaveBeenCalledWith(2, expect.objectContaining({ reason: 'item-press' }))
  })

  it('supports focusableWhenDisabled and per-item disabled', () => {
    const onPageChange = vi.fn<OnPageChange>()
    render(() => (
      <Pagination.Root total={50} defaultPage={1} onPageChange={onPageChange}>
        <Pagination.List>
          <li>
            <Pagination.Item page={2} disabled focusableWhenDisabled>
              2
            </Pagination.Item>
          </li>
        </Pagination.List>
      </Pagination.Root>
    ))

    const button = screen.getByRole('button', { name: '2' }) as HTMLButtonElement
    expect(button.disabled).toBe(false)
    expect(button.getAttribute('aria-disabled')).toBe('true')
    expect(button.getAttribute('data-disabled')).toBe('')
    expect(button.getAttribute('tabindex')).toBe('0')

    fireEvent.click(button)
    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('passes reactive state to function class and style props', () => {
    render(() => (
      <Pagination.Root total={30} defaultPage={1}>
        <Pagination.List>
          <li>
            <Pagination.Item
              page={1}
              class={(state) => (state.current ? 'is-current' : 'is-idle')}
              style={(state) => ({ opacity: state.current ? '1' : '0.5' })}
            >
              1
            </Pagination.Item>
          </li>
          <li>
            <Pagination.Item page={2} class={(state) => (state.current ? 'is-current' : 'is-idle')}>
              2
            </Pagination.Item>
          </li>
        </Pagination.List>
      </Pagination.Root>
    ))

    const item1 = screen.getByRole('button', { name: '1' })
    const item2 = screen.getByRole('button', { name: '2' })
    expect(item1.classList.contains('is-current')).toBe(true)
    expect(item2.classList.contains('is-idle')).toBe(true)

    fireEvent.click(item2)
    expect(item1.classList.contains('is-idle')).toBe(true)
    expect(item2.classList.contains('is-current')).toBe(true)
  })
})
