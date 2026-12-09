import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Pagination } from '..'
import type { PaginationRootChangeEventDetails } from '..'

type OnValueChange = (value: number, eventDetails: PaginationRootChangeEventDetails) => void

describe('<Pagination.Item />', () => {
  it('supports rendering as a link via render prop with nativeButton={false}', () => {
    const onValueChange = vi.fn<OnValueChange>()
    render(() => (
      <Pagination.Root count={5} defaultValue={1} onValueChange={onValueChange}>
        <Pagination.List>
          <li>
            <Pagination.Item
              value={2}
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
    expect(onValueChange).toHaveBeenCalledWith(2, expect.objectContaining({ reason: 'item-press' }))
  })

  it('supports focusableWhenDisabled and per-item disabled', () => {
    const onValueChange = vi.fn<OnValueChange>()
    render(() => (
      <Pagination.Root count={5} defaultValue={1} onValueChange={onValueChange}>
        <Pagination.List>
          <li>
            <Pagination.Item value={2} disabled focusableWhenDisabled>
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
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('passes reactive state to function class and style props', () => {
    render(() => (
      <Pagination.Root count={3} defaultValue={1}>
        <Pagination.List>
          <li>
            <Pagination.Item
              value={1}
              class={(state) => (state.current ? 'is-current' : 'is-idle')}
              style={(state) => ({ opacity: state.current ? '1' : '0.5' })}
            >
              1
            </Pagination.Item>
          </li>
          <li>
            <Pagination.Item
              value={2}
              class={(state) => (state.current ? 'is-current' : 'is-idle')}
            >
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
