import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Breadcrumbs } from '..'

describe('<Breadcrumbs.Root />', () => {
  it('renders semantic nav, ol, li, separator, and ellipsis structure with default ARIA attributes', () => {
    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/">Home</Breadcrumbs.Link>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator data-testid="sep">/</Breadcrumbs.Separator>
          <Breadcrumbs.Item>
            <Breadcrumbs.Ellipsis data-testid="ellipsis">…</Breadcrumbs.Ellipsis>
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator data-testid="sep-empty" />
          <Breadcrumbs.Item>
            <Breadcrumbs.Link current>Breadcrumbs</Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(nav.tagName).toBe('NAV')

    const list = nav.querySelector('ol')
    expect(list).not.toBeNull()
    expect(list?.tagName).toBe('OL')

    const sep = screen.getByTestId('sep')
    expect(sep.tagName).toBe('LI')
    expect(sep.getAttribute('role')).toBe('presentation')
    expect(sep.getAttribute('aria-hidden')).toBe('true')
    expect(sep.textContent).toBe('/')

    const emptySep = screen.getByTestId('sep-empty')
    expect(emptySep.tagName).toBe('LI')
    expect(emptySep.textContent).toBe('')

    const ellipsis = screen.getByTestId('ellipsis')
    expect(ellipsis.tagName).toBe('SPAN')
    expect(ellipsis.getAttribute('aria-hidden')).toBe('true')
    expect(ellipsis.textContent).toBe('…')
  })

  it('allows overriding aria-label on Root', () => {
    render(() => (
      <Breadcrumbs.Root aria-label="Documentation trail">
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/docs">Docs</Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    expect(screen.getByRole('navigation', { name: 'Documentation trail' })).toBeTruthy()
  })

  it('supports custom render, class, style, and ref composition across parts', () => {
    let navEl: HTMLElement | undefined
    let listEl: HTMLElement | undefined
    let itemEl: HTMLElement | undefined
    let sepEl: HTMLElement | undefined
    let ellipsisEl: HTMLElement | undefined

    render(() => (
      <Breadcrumbs.Root
        ref={(el) => {
          navEl = el
        }}
        class={['root-a', { 'root-b': true }]}
        style={{ padding: '4px' }}
      >
        <Breadcrumbs.List
          ref={(el) => {
            listEl = el
          }}
          class={() => 'list-fn'}
        >
          <Breadcrumbs.Item
            ref={(el) => {
              itemEl = el
            }}
            class="item-cls"
          >
            <Breadcrumbs.Ellipsis
              ref={(el) => {
                ellipsisEl = el
              }}
              aria-hidden={undefined}
              render={(props) => (
                <button type="button" aria-label="More pages" {...props}>
                  ...
                </button>
              )}
            />
          </Breadcrumbs.Item>
          <Breadcrumbs.Separator
            ref={(el) => {
              sepEl = el
            }}
            render={(props) => <span {...props}>&gt;</span>}
          />
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    expect(navEl?.tagName).toBe('NAV')
    expect(navEl?.classList.contains('root-a')).toBe(true)
    expect(navEl?.classList.contains('root-b')).toBe(true)
    expect(navEl?.style.padding).toBe('4px')

    expect(listEl?.tagName).toBe('OL')
    expect(listEl?.classList.contains('list-fn')).toBe(true)

    expect(itemEl?.tagName).toBe('LI')
    expect(itemEl?.classList.contains('item-cls')).toBe(true)

    expect(ellipsisEl?.tagName).toBe('BUTTON')
    expect(ellipsisEl?.getAttribute('aria-hidden')).toBeNull()
    expect(screen.getByRole('button', { name: 'More pages' })).toBe(ellipsisEl)

    expect(sepEl?.tagName).toBe('SPAN')
    expect(sepEl?.getAttribute('role')).toBe('presentation')
    expect(sepEl?.getAttribute('aria-hidden')).toBe('true')
  })
})
