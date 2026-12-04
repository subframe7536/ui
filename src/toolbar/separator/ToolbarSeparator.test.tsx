import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Toolbar, ToolbarSeparatorDataAttributes } from '../index'

describe('<Toolbar.Separator />', () => {
  it('renders role="separator" and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <Toolbar.Root>
        <Toolbar.Separator
          ref={(el) => {
            capturedRef = el
          }}
        />
      </Toolbar.Root>
    ))

    const separator = screen.getByRole('separator')
    expect(separator.tagName).toBe('DIV')
    expect(capturedRef).toBe(separator)
  })

  it.each([
    ['horizontal', 'vertical'],
    ['vertical', 'horizontal'],
  ] as const)('uses a %s separator in a %s toolbar', (separatorOrientation, toolbarOrientation) => {
    render(() => (
      <Toolbar.Root orientation={toolbarOrientation}>
        <Toolbar.Separator />
      </Toolbar.Root>
    ))

    const separator = screen.getByRole('separator')
    expect(separator.getAttribute('aria-orientation')).toBe(separatorOrientation)
    expect(separator.getAttribute(ToolbarSeparatorDataAttributes.orientation)).toBe(
      separatorOrientation,
    )
  })

  it('allows its orientation to be overridden and updates reactively', () => {
    const [orientation, setOrientation] = createSignal<'horizontal' | 'vertical'>('horizontal')

    render(() => (
      <Toolbar.Root orientation="horizontal">
        <Toolbar.Separator orientation={orientation()} />
      </Toolbar.Root>
    ))

    const separator = screen.getByRole('separator')
    expect(separator.getAttribute('aria-orientation')).toBe('horizontal')
    expect(separator.getAttribute(ToolbarSeparatorDataAttributes.orientation)).toBe('horizontal')

    setOrientation('vertical')
    flush()
    expect(separator.getAttribute('aria-orientation')).toBe('vertical')
    expect(separator.getAttribute(ToolbarSeparatorDataAttributes.orientation)).toBe('vertical')
  })

  it('supports string and function render props with functional class and style', () => {
    render(() => (
      <Toolbar.Root orientation="horizontal">
        <Toolbar.Separator render="hr" data-testid="tag-sep" />
        <Toolbar.Separator
          class={(state) => `sep-${state.orientation}`}
          style={(state) => ({ width: state.orientation === 'vertical' ? '1px' : '100%' })}
          render={(props, state) => (
            <span {...props} data-testid="fn-sep" data-state-orient={state.orientation} />
          )}
        />
      </Toolbar.Root>
    ))

    expect(screen.getByTestId('tag-sep').tagName).toBe('HR')

    const fnSep = screen.getByTestId('fn-sep')
    expect(fnSep.tagName).toBe('SPAN')
    expect(fnSep.className).toBe('sep-vertical')
    expect(fnSep.style.width).toBe('1px')
    expect(fnSep.getAttribute('data-state-orient')).toBe('vertical')
  })

  it('throws a descriptive error when rendered outside Toolbar.Root', () => {
    expect(() => render(() => <Toolbar.Separator />)).toThrow(
      'Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.',
    )
  })
})
