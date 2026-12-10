import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Breadcrumbs, BreadcrumbsLinkDataAttributes } from '..'

describe('<Breadcrumbs.Link />', () => {
  it('renders an anchor element with href and invokes onClick', () => {
    const onClick = vi.fn<(event: MouseEvent) => void>((event) => {
      event.preventDefault()
    })

    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/components" onClick={onClick}>
              Components
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const link = screen.getByRole('link', { name: 'Components' })
    expect(link.tagName).toBe('A')
    expect(link.getAttribute('href')).toBe('/components')
    expect(link.getAttribute('aria-current')).toBeNull()
    expect(link.getAttribute('aria-disabled')).toBeNull()
    expect(link.hasAttribute(BreadcrumbsLinkDataAttributes.current)).toBe(false)
    expect(link.hasAttribute(BreadcrumbsLinkDataAttributes.disabled)).toBe(false)

    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('sets aria-current="page" and data-current when current is true', () => {
    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/components/breadcrumbs" current>
              Breadcrumbs
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const link = screen.getByRole('link', { name: 'Breadcrumbs' })
    expect(link.getAttribute('aria-current')).toBe('page')
    expect(link.getAttribute(BreadcrumbsLinkDataAttributes.current)).toBe('')
  })

  it('sets aria-disabled="true" and data-disabled and prevents click navigation when disabled', () => {
    const onClick = vi.fn<() => void>()

    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link href="/restricted" disabled onClick={onClick}>
              Restricted
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const link = screen.getByRole('link', { name: 'Restricted' })
    expect(link.getAttribute('aria-disabled')).toBe('true')
    expect(link.getAttribute(BreadcrumbsLinkDataAttributes.disabled)).toBe('')
    expect(link.getAttribute('href')).toBeNull()

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
    link.dispatchEvent(clickEvent)
    expect(clickEvent.defaultPrevented).toBe(true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('passes reactive state to function class and style props', () => {
    const [current, setCurrent] = createSignal(false)
    const [disabled, setDisabled] = createSignal(false)

    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link
              href="/docs"
              current={current()}
              disabled={disabled()}
              class={(state) => [
                state.current ? 'is-current' : 'not-current',
                { 'is-disabled': state.disabled },
              ]}
              style={(state) => ({
                opacity: state.disabled ? '0.5' : '1',
                'font-weight': state.current ? '600' : '400',
              })}
            >
              Docs
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link.classList.contains('not-current')).toBe(true)
    expect(link.classList.contains('is-disabled')).toBe(false)
    expect(link.style.opacity).toBe('1')
    expect(link.style.fontWeight).toBe('400')

    setCurrent(true)
    flush()
    expect(link.classList.contains('is-current')).toBe(true)
    expect(link.style.fontWeight).toBe('600')
    expect(link.getAttribute('aria-current')).toBe('page')

    setDisabled(true)
    flush()
    expect(link.classList.contains('is-disabled')).toBe(true)
    expect(link.style.opacity).toBe('0.5')
    expect(link.getAttribute('aria-disabled')).toBe('true')
  })

  it('supports custom render prop and ref composition for router links', () => {
    let anchorEl: HTMLAnchorElement | undefined

    render(() => (
      <Breadcrumbs.Root>
        <Breadcrumbs.List>
          <Breadcrumbs.Item>
            <Breadcrumbs.Link
              href="/settings"
              ref={(el) => {
                anchorEl = el
              }}
              render={(props, state) => (
                <a {...props} data-router-link="" data-state-current={String(state.current)} />
              )}
            >
              Settings
            </Breadcrumbs.Link>
          </Breadcrumbs.Item>
        </Breadcrumbs.List>
      </Breadcrumbs.Root>
    ))

    const link = screen.getByRole('link', { name: 'Settings' })
    expect(anchorEl).toBe(link)
    expect(link.getAttribute('href')).toBe('/settings')
    expect(link.hasAttribute('data-router-link')).toBe(true)
    expect(link.getAttribute('data-state-current')).toBe('false')
  })
})
