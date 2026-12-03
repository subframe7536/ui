import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createEffect, createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { createCompositeNavigation, resolveCompositeNavigationKey } from './composite'

describe('composite navigation', () => {
  it('mirrors horizontal arrow keys in RTL direction', () => {
    expect(
      resolveCompositeNavigationKey('ArrowRight', { orientation: 'horizontal', direction: 'ltr' }),
    ).toEqual({ type: 'delta', delta: 1 })
    expect(
      resolveCompositeNavigationKey('ArrowRight', { orientation: 'horizontal', direction: 'rtl' }),
    ).toEqual({ type: 'delta', delta: -1 })
    expect(
      resolveCompositeNavigationKey('ArrowLeft', { orientation: 'horizontal', direction: 'rtl' }),
    ).toEqual({ type: 'delta', delta: 1 })
    expect(
      resolveCompositeNavigationKey('ArrowDown', { orientation: 'horizontal', direction: 'ltr' }),
    ).toBeNull()
    expect(resolveCompositeNavigationKey('ArrowDown', { orientation: 'both', cols: 3 })).toEqual({
      type: 'delta',
      delta: 3,
    })
  })

  it('registers items in DOM order and navigates with roving tabindex skipping disabled items', () => {
    function TestToolbar() {
      const nav = createCompositeNavigation({
        orientation: () => 'horizontal',
        loop: () => true,
      })

      function Item(props: { label: string; disabled?: boolean }) {
        const [el, setEl] = createSignal<HTMLElement>()
        const item = {
          element: el,
          disabled: () => Boolean(props.disabled),
        }

        createEffect(
          () => el(),
          (node) => {
            if (!node) {
              return
            }
            return nav.registerItem(item)
          },
        )

        return (
          <button
            ref={setEl}
            type="button"
            disabled={props.disabled}
            tabindex={nav.getItemTabIndex(item)}
          >
            {props.label}
          </button>
        )
      }

      return (
        <div role="toolbar" onKeyDown={(e) => nav.handleKeyDown(e)}>
          <Item label="One" />
          <Item label="Two" disabled />
          <Item label="Three" />
        </div>
      )
    }

    render(() => <TestToolbar />)
    flush()

    const one = screen.getByRole('button', { name: 'One' })
    const two = screen.getByRole('button', { name: 'Two' })
    const three = screen.getByRole('button', { name: 'Three' })

    expect(one.getAttribute('tabindex')).toBe('0')
    expect(two.getAttribute('tabindex')).toBe('-1')
    expect(three.getAttribute('tabindex')).toBe('-1')

    one.focus()
    fireEvent.keyDown(one, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(three)
    expect(three.getAttribute('tabindex')).toBe('0')
    expect(one.getAttribute('tabindex')).toBe('-1')

    fireEvent.keyDown(three, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(one)

    fireEvent.keyDown(one, { key: 'End' })
    expect(document.activeElement).toBe(three)

    fireEvent.keyDown(three, { key: 'Home' })
    expect(document.activeElement).toBe(one)
  })
})
