import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Field } from '../index'

afterEach(cleanup)

describe('<Field.Label />', () => {
  it('associates native <label> with Field.Control via htmlFor/id', () => {
    render(() => (
      <Field.Root>
        <Field.Label data-testid="label">Username</Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label') as HTMLLabelElement
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(label.tagName).toBe('LABEL')
    expect(label.htmlFor).toBe(input.id)
  })

  it('associates with a Field.Control that specifies a custom id', () => {
    render(() => (
      <Field.Root>
        <Field.Label data-testid="label">Email</Field.Label>
        <Field.Control id="custom-email-input" />
      </Field.Root>
    ))

    const label = screen.getByTestId('label') as HTMLLabelElement
    expect(label.htmlFor).toBe('custom-email-input')
  })

  it('supports nativeLabel={false} with custom element and focuses control on click', () => {
    render(() => (
      <Field.Root>
        <Field.Label nativeLabel={false} render="span" data-testid="label">
          Alias
        </Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(label.tagName).toBe('SPAN')
    expect(label.hasAttribute('for')).toBe(false)

    fireEvent.click(label)
    expect(document.activeElement).toBe(input)
  })

  it('prevents text selection on double mouseDown on native label', () => {
    render(() => (
      <Field.Root>
        <Field.Label data-testid="label">Double Click</Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    const event = new MouseEvent('mousedown', { detail: 2, cancelable: true, bubbles: true })
    label.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
  })

  describe('prop: id', () => {
    it('generates a default id when id prop is not provided', () => {
      render(() => (
        <Field.Root>
          <Field.Label data-testid="label">Auto ID</Field.Label>
          <Field.Control />
        </Field.Root>
      ))

      expect(screen.getByTestId('label').id).not.toBe('')
    })

    it('uses custom id prop on the rendered label', () => {
      render(() => (
        <Field.Root>
          <Field.Label id="my-label-id" data-testid="label">
            Custom ID
          </Field.Label>
          <Field.Control />
        </Field.Root>
      ))

      expect(screen.getByTestId('label').id).toBe('my-label-id')
    })

    it('updates label id reactively when id prop changes', () => {
      const [labelId, setLabelId] = createSignal('lbl-1')

      render(() => (
        <Field.Root>
          <Field.Label id={labelId()} data-testid="label">
            Reactive ID
          </Field.Label>
          <Field.Control />
        </Field.Root>
      ))

      expect(screen.getByTestId('label').id).toBe('lbl-1')
      setLabelId('lbl-2')
      flush()
      expect(screen.getByTestId('label').id).toBe('lbl-2')
    })
  })

  describe('prop: render', () => {
    it('supports string tag render prop', () => {
      render(() => (
        <Field.Root>
          <Field.Label render="div" nativeLabel={false} data-testid="label">
            Div Label
          </Field.Label>
          <Field.Control />
        </Field.Root>
      ))

      expect(screen.getByTestId('label').tagName).toBe('DIV')
    })

    it('supports function render prop receiving props and field state', () => {
      render(() => (
        <Field.Root disabled>
          <Field.Label
            render={(props, state) => (
              <span {...props} data-testid="label" data-dis={String(state.disabled)}>
                Fn Label
              </span>
            )}
            nativeLabel={false}
          />
          <Field.Control />
        </Field.Root>
      ))

      const label = screen.getByTestId('label')
      expect(label.tagName).toBe('SPAN')
      expect(label.getAttribute('data-dis')).toBe('true')
    })
  })

  it('reflects field state data attributes (disabled, touched, dirty, filled, focused, valid, invalid)', () => {
    render(() => (
      <Field.Root validationMode="onBlur">
        <Field.Label data-testid="label">Name</Field.Label>
        <Field.Control required />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    const input = screen.getByRole('textbox')

    fireEvent.focus(input)
    expect(label.hasAttribute('data-focused')).toBe(true)

    fireEvent.input(input, { target: { value: 'Jane' } })
    expect(label.hasAttribute('data-dirty')).toBe(true)
    expect(label.hasAttribute('data-filled')).toBe(true)

    fireEvent.blur(input)
    expect(label.hasAttribute('data-focused')).toBe(false)
    expect(label.hasAttribute('data-touched')).toBe(true)
    expect(label.hasAttribute('data-valid')).toBe(true)
  })

  it('reflects data-disabled and data-invalid from Field.Root', () => {
    render(() => (
      <Field.Root disabled invalid>
        <Field.Label data-testid="label">Locked</Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    expect(label.hasAttribute('data-disabled')).toBe(true)
    expect(label.hasAttribute('data-invalid')).toBe(true)
  })

  it('supports functional class and style props', () => {
    render(() => (
      <Field.Root disabled>
        <Field.Label
          data-testid="label"
          class={(s) => (s.disabled ? 'lbl-dis' : 'lbl-en')}
          style={(s) => ({ 'font-weight': s.disabled ? '400' : '700' })}
        >
          Styled
        </Field.Label>
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    expect(label.classList.contains('lbl-dis')).toBe(true)
    expect(label.style.fontWeight).toBe('400')
  })

  it('composes user onClick, onMouseDown, and onPointerDown handlers', () => {
    const onClick = vi.fn<() => void>()
    const onMouseDown = vi.fn<() => void>()
    const onPointerDown = vi.fn<() => void>()

    render(() => (
      <Field.Root>
        <Field.Label
          data-testid="label"
          onClick={onClick}
          onMouseDown={onMouseDown}
          onPointerDown={onPointerDown}
        >
          Interactive
        </Field.Label>
        <Field.Control />
      </Field.Root>
    ))

    const label = screen.getByTestId('label')
    fireEvent.pointerDown(label)
    fireEvent.mouseDown(label)
    fireEvent.click(label)

    expect(onPointerDown).toHaveBeenCalledTimes(1)
    expect(onMouseDown).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
