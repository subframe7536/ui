import { render } from '@solidjs/testing-library'
import type { JSX } from '@solidjs/web'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Render } from './render'
import type { ComponentRenderProp, HTMLProps } from './types'
import { mergeGetterState } from './utils'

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

  it('supports reactive render function updates and falls back to defaultTag when undefined', () => {
    const renderAnchor: ComponentRenderProp = (p) => <a {...p} />
    const renderSection: ComponentRenderProp = (p) => <section {...p} />
    const [renderProp, setRenderProp] = createSignal<ComponentRenderProp | undefined>(
      () => renderAnchor,
    )
    const { container } = render(() => (
      <Render defaultTag="button" render={renderProp()} data-role="link">
        Go
      </Render>
    ))

    let el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('A')
    expect(el.getAttribute('data-role')).toBe('link')
    expect(el.textContent).toBe('Go')

    setRenderProp(() => renderSection)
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

  it('invokes a render function once while keeping getter-backed state fine-grained reactive', () => {
    const [open, setOpen] = createSignal(false)
    const [count, setCount] = createSignal(0)
    let countReads = 0

    const state = {
      get open() {
        return open()
      },
      get count() {
        countReads += 1
        return count()
      },
    }

    const renderSpy = vi.fn<(p: HTMLProps, state: { open: boolean; count: number }) => JSX.Element>(
      (p, s) => (
        <section {...p} data-live-open={String(s.open)}>
          {s.open ? 'Open' : 'Closed'}
        </section>
      ),
    )

    const { container } = render(() => (
      <Render
        defaultTag="div"
        render={renderSpy}
        state={state}
        data-open={open() ? '' : undefined}
      />
    ))

    const el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('SECTION')
    expect(el.getAttribute('data-live-open')).toBe('false')
    expect(el.textContent).toBe('Closed')
    expect(el.hasAttribute('data-open')).toBe(false)
    expect(renderSpy).toHaveBeenCalledTimes(1)
    expect(countReads).toBe(0)

    setOpen(true)
    flush()
    expect(el.getAttribute('data-live-open')).toBe('true')
    expect(el.textContent).toBe('Open')
    expect(el.hasAttribute('data-open')).toBe(true)
    // render callback itself stays mounted once; only reactive bindings update
    expect(renderSpy).toHaveBeenCalledTimes(1)
    expect(countReads).toBe(0)

    setCount(1)
    flush()
    expect(countReads).toBe(0)
  })

  it('resolves functional class and style props reactively and merges baseClass/baseStyle', () => {
    const [open, setOpen] = createSignal(false)
    const state = {
      get open() {
        return open()
      },
    }

    const { container } = render(() => (
      <Render
        defaultTag="div"
        state={state}
        baseClass="internal-base"
        baseStyle={{ position: 'relative', opacity: '0.5' }}
        class={(s) => (s.open ? 'is-open' : 'is-closed')}
        style={(s) => (s.open ? { opacity: '1' } : 'color: red')}
      />
    ))

    const el = container.firstElementChild as HTMLElement
    expect(el.className).toBe('internal-base is-closed')
    expect(el.style.position).toBe('relative')
    expect(el.style.color).toBe('red')

    setOpen(true)
    flush()
    expect(el.className).toBe('internal-base is-open')
    expect(el.style.position).toBe('relative')
    expect(el.style.opacity).toBe('1')
  })

  it('passes resolved class and style to custom render(props, state) functions', () => {
    const [active, setActive] = createSignal(false)
    const state = {
      get active() {
        return active()
      },
    }
    const renderSpy = vi.fn<(p: HTMLProps, s: { active: boolean }) => JSX.Element>((p) => (
      <article {...p} />
    ))

    const { container } = render(() => (
      <Render
        defaultTag="div"
        state={state}
        render={renderSpy}
        class={(s) => (s.active ? 'active' : 'idle')}
        style={(s) => ({ opacity: s.active ? '1' : '0.4' })}
      />
    ))

    const el = container.firstElementChild as HTMLElement
    expect(el.tagName).toBe('ARTICLE')
    expect(el.className).toBe('idle')
    expect(el.style.opacity).toBe('0.4')
    expect(renderSpy).toHaveBeenCalledTimes(1)

    setActive(true)
    flush()
    expect(el.className).toBe('active')
    expect(el.style.opacity).toBe('1')
    expect(renderSpy).toHaveBeenCalledTimes(1)
  })

  it('mergeGetterState preserves lazy getter reactivity without eager reads', () => {
    const [disabled, setDisabled] = createSignal(false)
    const [checked, setChecked] = createSignal(false)
    let unusedReads = 0

    const base = {
      get disabled() {
        return disabled()
      },
      get unused() {
        unusedReads += 1
        return 'never'
      },
    }
    const merged = mergeGetterState(base, {
      get checked() {
        return checked()
      },
      get disabled() {
        return disabled() || checked()
      },
    })

    expect(unusedReads).toBe(0)
    expect(merged.disabled).toBe(false)
    expect(merged.checked).toBe(false)

    setChecked(true)
    flush()
    expect(merged.checked).toBe(true)
    expect(merged.disabled).toBe(true)
    expect(unusedReads).toBe(0)

    setDisabled(true)
    flush()
    expect(merged.disabled).toBe(true)
    expect(unusedReads).toBe(0)
  })

  it('supports switching reactively between defaultTag and render function', () => {
    const [useFn, setUseFn] = createSignal(false)
    const { container } = render(() => (
      <Render
        defaultTag="span"
        render={useFn() ? (p) => <article {...p} data-custom="1" /> : undefined}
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

  it('supports ref array composition with getter-backed state', () => {
    const [active, setActive] = createSignal(false)
    let refA: HTMLElement | undefined
    let refB: HTMLElement | undefined

    const state = {
      get active() {
        return active()
      },
    }

    const { container } = render(() => (
      <Render
        defaultTag="div"
        state={state}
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

  it('preserves DOM identity and focus across reactive spread updates with a stable render callback', () => {
    const [extraProps, setExtraProps] = createSignal<Record<string, unknown>>({
      'data-step': '1',
    })
    const renderSpy = vi.fn<ComponentRenderProp>((p) => <button type="button" {...p} />)

    const { container } = render(() => (
      <Render defaultTag="div" render={renderSpy} {...extraProps()}>
        Action
      </Render>
    ))

    const initialEl = container.firstElementChild as HTMLButtonElement
    initialEl.focus()
    expect(document.activeElement).toBe(initialEl)
    expect(initialEl.getAttribute('data-step')).toBe('1')
    expect(renderSpy).toHaveBeenCalledTimes(1)

    setExtraProps({ 'data-step': '2', 'aria-label': 'Updated' })
    flush()

    const updatedEl = container.firstElementChild as HTMLButtonElement
    expect(updatedEl).toBe(initialEl)
    expect(document.activeElement).toBe(initialEl)
    expect(updatedEl.getAttribute('data-step')).toBe('2')
    expect(updatedEl.getAttribute('aria-label')).toBe('Updated')
    expect(renderSpy).toHaveBeenCalledTimes(1)
  })

  it('supports false (JSX.RemoveAttribute) and native HTMLAttributes style spreads', () => {
    const [hideStyle, setHideStyle] = createSignal(false)
    const nativeAttrs: JSX.HTMLAttributes<HTMLDivElement> = {
      style: false,
    }

    const { container } = render(() => (
      <div>
        <Render
          defaultTag="div"
          data-testid="toggle-style"
          style={() => (hideStyle() ? false : { color: 'red' })}
        />
        <Render
          defaultTag="div"
          data-testid="base-style"
          baseStyle={{ position: 'relative' }}
          style={false}
        />
        <Render defaultTag="div" data-testid="spread-style" {...nativeAttrs} />
      </div>
    ))

    const toggleEl = container.querySelector('[data-testid="toggle-style"]') as HTMLElement
    const baseEl = container.querySelector('[data-testid="base-style"]') as HTMLElement
    const spreadEl = container.querySelector('[data-testid="spread-style"]') as HTMLElement

    expect(toggleEl.style.color).toBe('red')
    expect(baseEl.style.position).toBe('relative')
    expect(spreadEl.getAttribute('style')).toBeNull()

    setHideStyle(true)
    flush()
    expect(toggleEl.getAttribute('style')).toBeNull()
  })
})
