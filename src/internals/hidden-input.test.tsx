import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { HiddenInput } from './hidden-input'
import type { HiddenInputCustomProps } from './hidden-input'

describe('hiddenInput safe customization', () => {
  it('merges safe customProps while stripping protected control-owned invariants', () => {
    let internalEl: HTMLInputElement | undefined
    let customEl: HTMLInputElement | undefined
    const calls: Array<string> = []

    // Simulate an untyped spread attempting to clobber protected attributes.
    const unsafeCustom = {
      'data-testid': 'hidden-input',
      'aria-label': 'Custom label',
      autocomplete: 'off',
      class: 'custom-cls',
      style: { opacity: 1, zIndex: 99, width: '200px', overflow: 'visible' },
      type: 'text',
      name: 'evil-name',
      value: 'evil-val',
      disabled: true,
      required: true,
      ref: (el: HTMLInputElement) => {
        customEl = el
      },
      onChange: () => {
        calls.push('user:change')
      },
      onFocus: () => {
        calls.push('user:focus')
      },
    } as unknown as HiddenInputCustomProps

    render(() => (
      <HiddenInput
        type="checkbox"
        name="real-name"
        value="real-val"
        disabled={false}
        required={false}
        class="internal-cls"
        ref={(el) => {
          internalEl = el
        }}
        onChange={() => {
          calls.push('internal:change')
        }}
        onFocus={() => {
          calls.push('internal:focus')
        }}
        customProps={unsafeCustom}
      />
    ))
    flush()

    const input = screen.getByTestId('hidden-input') as HTMLInputElement
    expect(internalEl).toBe(input)
    expect(customEl).toBe(input)
    expect(input.type).toBe('checkbox')
    expect(input.name).toBe('real-name')
    expect(input.value).toBe('real-val')
    expect(input.disabled).toBe(false)
    expect(input.required).toBe(false)
    expect(input.getAttribute('aria-label')).toBe('Custom label')
    expect(input.getAttribute('autocomplete')).toBe('off')
    expect(input.className).toContain('internal-cls')
    expect(input.className).toContain('custom-cls')
    // Visually hidden style invariants win over custom style overrides.
    expect(input.style.position).toBe('absolute')
    expect(input.style.overflow).toBe('hidden')
    expect(input.style.width).toBe('1px')

    fireEvent.focus(input)
    fireEvent.change(input)
    expect(calls).toEqual(['user:focus', 'internal:focus', 'user:change', 'internal:change'])
  })

  it('respects preventBaseUIHandler() from customProps handlers', () => {
    const internalClick = vi.fn<() => void>()
    render(() => (
      <HiddenInput
        type="checkbox"
        data-testid="hi"
        onClick={internalClick}
        customProps={{
          onClick: (event) => {
            ;(event as Event & { preventBaseUIHandler?: () => void }).preventBaseUIHandler?.()
          },
        }}
      />
    ))
    flush()

    fireEvent.click(screen.getByTestId('hi'))
    expect(internalClick).not.toHaveBeenCalled()
  })
})
