import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Field } from '../index'

afterEach(cleanup)

describe('<Field.Description />', () => {
  it('registers id in aria-describedby and cleans up on unmount', () => {
    const [show, setShow] = createSignal(true)

    render(() => (
      <Field.Root>
        <Field.Control aria-describedby="ext-desc" />
        <Show when={show()}>
          <Field.Description>Helper</Field.Description>
        </Show>
      </Field.Root>
    ))

    const input = screen.getByRole('textbox')
    const desc = screen.getByText('Helper')
    expect(desc.tagName).toBe('P')
    expect(input.getAttribute('aria-describedby')).toBe(`ext-desc ${desc.id}`)

    setShow(false)
    flush()
    expect(input.getAttribute('aria-describedby')).toBe('ext-desc')
  })

  it('uses custom id and updates aria-describedby reactively', () => {
    const [descId, setDescId] = createSignal('hint-1')

    render(() => (
      <Field.Root>
        <Field.Control />
        <Field.Description id={descId()}>Custom hint</Field.Description>
      </Field.Root>
    ))

    const input = screen.getByRole('textbox')
    expect(screen.getByText('Custom hint').id).toBe('hint-1')
    expect(input.getAttribute('aria-describedby')).toBe('hint-1')

    setDescId('hint-2')
    flush()
    expect(screen.getByText('Custom hint').id).toBe('hint-2')
    expect(input.getAttribute('aria-describedby')).toBe('hint-2')
  })

  it('does not register empty string id in aria-describedby', () => {
    render(() => (
      <Field.Root>
        <Field.Control />
        <Field.Description id="">Empty ID hint</Field.Description>
      </Field.Root>
    ))

    expect(screen.getByText('Empty ID hint').id).toBe('')
    expect(screen.getByRole('textbox').hasAttribute('aria-describedby')).toBe(false)
  })

  it('reflects field state data attributes (disabled, dirty, touched, filled, focused, invalid)', () => {
    render(() => (
      <Field.Root invalid>
        <Field.Control />
        <Field.Description data-testid="desc">State hint</Field.Description>
      </Field.Root>
    ))

    const input = screen.getByRole('textbox')
    const desc = screen.getByTestId('desc')
    expect(desc.hasAttribute('data-invalid')).toBe(true)

    fireEvent.focus(input)
    expect(desc.hasAttribute('data-focused')).toBe(true)

    fireEvent.input(input, { target: { value: 'abc' } })
    expect(desc.hasAttribute('data-dirty')).toBe(true)
    expect(desc.hasAttribute('data-filled')).toBe(true)

    fireEvent.blur(input)
    expect(desc.hasAttribute('data-touched')).toBe(true)
    expect(desc.hasAttribute('data-focused')).toBe(false)
  })

  it('supports functional class, style, and ref props', () => {
    let captured: HTMLElement | undefined

    render(() => (
      <Field.Root disabled>
        <Field.Description
          ref={(el) => {
            captured = el
          }}
          class={(s) => (s.disabled ? 'desc-disabled' : 'desc-enabled')}
          style={(s) => ({ opacity: s.disabled ? '0.5' : '1' })}
        >
          Styled hint
        </Field.Description>
      </Field.Root>
    ))

    const desc = screen.getByText('Styled hint')
    expect(captured).toBe(desc)
    expect(desc.classList.contains('desc-disabled')).toBe(true)
    expect(desc.style.opacity).toBe('0.5')
    expect(desc.hasAttribute('data-disabled')).toBe(true)
  })

  describe('prop: render', () => {
    it('supports string tag render prop', () => {
      render(() => (
        <Field.Root>
          <Field.Control />
          <Field.Description render="span">Span hint</Field.Description>
        </Field.Root>
      ))

      const desc = screen.getByText('Span hint')
      expect(desc.tagName).toBe('SPAN')
      expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toBe(desc.id)
    })

    it('supports function render prop with custom id and state', () => {
      render(() => (
        <Field.Root disabled>
          <Field.Control />
          <Field.Description
            render={(props, state) => (
              <div {...props} id="custom-render-desc" data-is-dis={String(state.disabled)} />
            )}
          >
            Custom Rendered
          </Field.Description>
        </Field.Root>
      ))

      const desc = screen.getByText('Custom Rendered')
      expect(desc.tagName).toBe('DIV')
      expect(desc.id).toBe('custom-render-desc')
      expect(desc.getAttribute('data-is-dis')).toBe('true')
      expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toBe(
        'custom-render-desc',
      )
    })
  })
})
