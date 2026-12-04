import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Toolbar, ToolbarButtonDataAttributes } from '../index'

describe('<Toolbar.Button />', () => {
  it('renders a native button with default attributes and forwards ref', () => {
    let capturedRef: HTMLButtonElement | undefined

    render(() => (
      <Toolbar.Root>
        <Toolbar.Button
          ref={(el) => {
            capturedRef = el
          }}
        >
          Save
        </Toolbar.Button>
      </Toolbar.Root>
    ))

    const button = screen.getByRole('button', { name: 'Save' }) as HTMLButtonElement
    expect(button.tagName).toBe('BUTTON')
    expect(button.type).toBe('button')
    expect(button.getAttribute(ToolbarButtonDataAttributes.orientation)).toBe('horizontal')
    expect(button.hasAttribute(ToolbarButtonDataAttributes.focusable)).toBe(true)
    expect(button.hasAttribute(ToolbarButtonDataAttributes.disabled)).toBe(false)
    expect(button.getAttribute('tabindex')).toBe('0')
    expect(capturedRef).toBe(button)
  })

  it('throws when rendered outside Toolbar.Root', () => {
    expect(() => render(() => <Toolbar.Button>Orphan</Toolbar.Button>)).toThrow(
      'Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.',
    )
  })

  describe('prop: nativeButton', () => {
    it('custom element: dispatches clicks from Space and Enter keyboard activation', () => {
      const handleClick = vi.fn<(...args: Array<any>) => any>()
      const handleAncestorClick = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <div onClick={handleAncestorClick}>
          <Toolbar.Root>
            <Toolbar.Button
              nativeButton={false}
              render={(props) => <span {...props} />}
              onClick={handleClick}
            >
              Save
            </Toolbar.Button>
          </Toolbar.Root>
        </div>
      ))

      const button = screen.getByRole('button', { name: 'Save' })
      expect(button.tagName).toBe('SPAN')
      expect(button.getAttribute('role')).toBe('button')
      expect(button.getAttribute('tabindex')).toBe('0')

      button.focus()
      fireEvent.keyDown(button, { key: ' ' })
      fireEvent.keyUp(button, { key: ' ' })
      expect(handleClick).toHaveBeenCalledTimes(1)
      expect(handleAncestorClick).toHaveBeenCalledTimes(1)

      fireEvent.keyDown(button, { key: 'Enter' })
      expect(handleClick).toHaveBeenCalledTimes(2)
      expect(handleAncestorClick).toHaveBeenCalledTimes(2)
    })
  })

  describe('prop: disabled', () => {
    it('disables the button while keeping it focusable by default', () => {
      const handleClick = vi.fn<(...args: Array<any>) => any>()
      const handleMouseDown = vi.fn<(...args: Array<any>) => any>()
      const handlePointerDown = vi.fn<(...args: Array<any>) => any>()
      const handleKeyDown = vi.fn<(...args: Array<any>) => any>()
      const handleMouseMove = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Toolbar.Root>
          <Toolbar.Button
            disabled
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onPointerDown={handlePointerDown}
            onKeyDown={handleKeyDown}
            onMouseMove={handleMouseMove}
          >
            Disabled
          </Toolbar.Button>
        </Toolbar.Root>
      ))

      const button = screen.getByRole('button', { name: 'Disabled' })

      expect(button.hasAttribute('disabled')).toBe(false)
      expect(button.hasAttribute(ToolbarButtonDataAttributes.disabled)).toBe(true)
      expect(button.hasAttribute(ToolbarButtonDataAttributes.focusable)).toBe(true)
      expect(button.getAttribute('aria-disabled')).toBe('true')
      expect(button.getAttribute('tabindex')).toBe('0')

      fireEvent.mouseMove(button)
      expect(handleMouseMove).toHaveBeenCalledTimes(1)

      fireEvent.pointerDown(button)
      fireEvent.mouseDown(button)
      fireEvent.click(button)
      expect(fireEvent.keyDown(button, { key: ' ' })).toBe(false)
      expect(fireEvent.keyDown(button, { key: 'Enter' })).toBe(false)

      expect(handleClick).not.toHaveBeenCalled()
      expect(handleMouseDown).not.toHaveBeenCalled()
      expect(handlePointerDown).not.toHaveBeenCalled()
      expect(handleKeyDown).not.toHaveBeenCalled()
    })

    it('uses the native disabled attribute when focusableWhenDisabled is false', () => {
      render(() => (
        <Toolbar.Root>
          <Toolbar.Button disabled focusableWhenDisabled={false}>
            Disabled
          </Toolbar.Button>
        </Toolbar.Root>
      ))

      const button = screen.getByRole('button', { name: 'Disabled' })

      expect(button.hasAttribute('disabled')).toBe(true)
      expect(button.hasAttribute(ToolbarButtonDataAttributes.disabled)).toBe(true)
      expect(button.hasAttribute(ToolbarButtonDataAttributes.focusable)).toBe(false)
      expect(button.hasAttribute('aria-disabled')).toBe(false)
    })
  })

  describe('prop: render, class, style', () => {
    it('passes reactive state to functional class, style, and render', () => {
      const [disabled, setDisabled] = createSignal(false)
      const [focusable, setFocusable] = createSignal(true)

      render(() => (
        <Toolbar.Root orientation="vertical">
          <Toolbar.Button
            disabled={disabled()}
            focusableWhenDisabled={focusable()}
            class={(state) => ['tb-btn', { 'is-disabled': state.disabled }]}
            style={(state) => ({ opacity: state.disabled ? '0.5' : '1' })}
            render={(props, state) => (
              <button
                {...props}
                data-state-disabled={String(state.disabled)}
                data-state-focusable={String(state.focusable)}
                data-state-orient={state.orientation}
              />
            )}
          >
            Item
          </Toolbar.Button>
        </Toolbar.Root>
      ))

      const button = screen.getByRole('button', { name: 'Item' })
      expect(button.classList.contains('tb-btn')).toBe(true)
      expect(button.classList.contains('is-disabled')).toBe(false)
      expect(button.style.opacity).toBe('1')
      expect(button.getAttribute('data-state-disabled')).toBe('false')
      expect(button.getAttribute('data-state-focusable')).toBe('true')
      expect(button.getAttribute('data-state-orient')).toBe('vertical')

      setDisabled(true)
      setFocusable(false)
      flush()

      expect(button.classList.contains('is-disabled')).toBe(true)
      expect(button.style.opacity).toBe('0.5')
      expect(button.getAttribute('data-state-disabled')).toBe('true')
      expect(button.getAttribute('data-state-focusable')).toBe('false')
    })
  })
})
