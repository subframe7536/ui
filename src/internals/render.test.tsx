import { render } from '@solidjs/testing-library'
import type { JSX } from '@solidjs/web'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Render } from './render'
import type { ComponentRenderProp, HTMLProps } from './types'

describe('internals/Render', () => {
  it('renders the defaultTag with forwarded attributes and children', () => {
    const { container } = render(() => (
      <Render defaultTag="button" type="button" data-test="ok">
        Click me
      </Render>
    ))

    const el = container.firstElementChild as HTMLButtonElement
    expect(el.tagName).toBe('BUTTON')
    expect(el.getAttribute('type')).toBe('button')
    expect(el.getAttribute('data-test')).toBe('ok')
    expect(el.textContent).toBe('Click me')
    expect(el.hasAttribute('defaultTag')).toBe(false)
    expect(el.hasAttribute('render')).toBe(false)
    expect(el.hasAttribute('state')).toBe(false)
  })

  it('supports reactive defaultTag updates', () => {
    const [tag, setTag] = createSignal<'nav' | 'div'>('nav')
    const { container } = render(() => <Render defaultTag={tag()}>Content</Render>)
    expect(container.firstElementChild?.tagName).toBe('NAV')

    setTag('div')
    flush()
    expect(container.firstElementChild?.tagName).toBe('DIV')
    expect(container.firstElementChild?.textContent).toBe('Content')
  })

  it('renders a custom HTML tag when render is a string and reacts to tag changes', () => {
    const [renderProp, setRenderProp] = createSignal<ComponentRenderProp | undefined>('a')
    const { container } = render(() => (
      <Render defaultTag="button" render={renderProp()} data-role="link">
        Go
      </Render>
    ))

    let el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('A')
    expect(el.getAttribute('data-role')).toBe('link')
    expect(el.textContent).toBe('Go')

    setRenderProp('section')
    flush()
    el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('SECTION')
    expect(el.getAttribute('data-role')).toBe('link')
    expect(el.textContent).toBe('Go')

    setRenderProp(undefined)
    flush()
    el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('BUTTON')
    expect(el.textContent).toBe('Go')
  })

  it('invokes a render function inside untrack with typed HTMLProps and resolved state', () => {
    const [open, setOpen] = createSignal(false)
    const renderSpy = vi.fn<(p: HTMLProps, state: { open: boolean }) => JSX.Element>((p, state) => (
      <section {...p} data-initial-open={String(state.open)} />
    ))

    const { container } = render(() => (
      <Render
        defaultTag="div"
        render={renderSpy}
        state={() => ({ open: open() })}
        data-open={open() ? '' : undefined}
      >
        Body
      </Render>
    ))

    const el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('SECTION')
    expect(el.getAttribute('data-initial-open')).toBe('false')
    expect(el.hasAttribute('data-open')).toBe(false)
    expect(renderSpy).toHaveBeenCalledTimes(1)

    setOpen(true)
    flush()
    expect(el.hasAttribute('data-open')).toBe(true)
    // render callback itself should not re-execute when state updates
    expect(renderSpy).toHaveBeenCalledTimes(1)
  })

  it('supports switching reactively between string tag and render function', () => {
    const [useFn, setUseFn] = createSignal(false)
    const { container } = render(() => (
      <Render
        defaultTag="div"
        render={useFn() ? (p) => <article {...p} data-custom="1" /> : 'span'}
      >
        Item
      </Render>
    ))

    expect(container.firstElementChild?.tagName).toBe('SPAN')

    setUseFn(true)
    flush()
    expect(container.firstElementChild?.tagName).toBe('ARTICLE')
    expect(container.firstElementChild?.getAttribute('data-custom')).toBe('1')
    expect(container.firstElementChild?.textContent).toBe('Item')
  })

  it('supports reactive Proxy state objects and ref array composition', () => {
    const [active, setActive] = createSignal(false)
    let refA: HTMLElement | undefined
    let refB: HTMLElement | undefined

    const reactiveState = new Proxy({} as { active: boolean }, {
      get: (_, key) => (key === 'active' ? active() : undefined),
    })

    const { container } = render(() => (
      <Render
        defaultTag="div"
        state={reactiveState}
        render={(p, s) => <span {...p} data-active={s.active ? 'yes' : 'no'} />}
        ref={[
          (el) => {
            refA = el
          },
          (el) => {
            refB = el
          },
        ]}
      />
    ))

    const el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('SPAN')
    expect(el.getAttribute('data-active')).toBe('no')
    expect(refA).toBe(el)
    expect(refB).toBe(el)

    setActive(true)
    flush()
    expect(el.getAttribute('data-active')).toBe('yes')
  })
})
