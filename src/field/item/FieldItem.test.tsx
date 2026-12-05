import { cleanup, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Field } from '../index'

afterEach(cleanup)

describe('<Field.Item />', () => {
  describe('prop: disabled', () => {
    it('propagates item disabled state to children and sets data-disabled', () => {
      render(() => (
        <Field.Root>
          <Field.Item disabled data-testid="item">
            <Field.Description data-testid="desc">Item hint</Field.Description>
          </Field.Item>
        </Field.Root>
      ))

      expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(true)
      expect(screen.getByTestId('desc').hasAttribute('data-disabled')).toBe(true)
    })

    it('inherits disabled from Field.Root even when Field.Item disabled is false', () => {
      render(() => (
        <Field.Root disabled>
          <Field.Item disabled={false} data-testid="item">
            <Field.Description data-testid="desc">Inherited</Field.Description>
          </Field.Item>
        </Field.Root>
      ))

      expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(true)
      expect(screen.getByTestId('desc').hasAttribute('data-disabled')).toBe(true)
    })

    it('updates data-disabled reactively when item disabled toggles', () => {
      const [disabled, setDisabled] = createSignal(false)

      render(() => (
        <Field.Root>
          <Field.Item disabled={disabled()} data-testid="item">
            <Field.Description data-testid="desc">Toggleable</Field.Description>
          </Field.Item>
        </Field.Root>
      ))

      expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(false)
      expect(screen.getByTestId('desc').hasAttribute('data-disabled')).toBe(false)

      setDisabled(true)
      flush()
      expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(true)
      expect(screen.getByTestId('desc').hasAttribute('data-disabled')).toBe(true)
    })
  })

  it('scopes LabelableProvider independently per Field.Item', () => {
    render(() => (
      <Field.Root>
        <Field.Item data-testid="item-1">
          <Field.Label data-testid="label-1">First</Field.Label>
          <Field.Control data-testid="ctrl-1" />
        </Field.Item>
        <Field.Item data-testid="item-2">
          <Field.Label data-testid="label-2">Second</Field.Label>
          <Field.Control data-testid="ctrl-2" />
        </Field.Item>
      </Field.Root>
    ))

    const ctrl1 = screen.getByTestId('ctrl-1')
    const ctrl2 = screen.getByTestId('ctrl-2')
    expect(screen.getByTestId('label-1').getAttribute('for')).toBe(ctrl1.id)
    expect(screen.getByTestId('label-2').getAttribute('for')).toBe(ctrl2.id)
    expect(ctrl1.id).not.toBe(ctrl2.id)
  })

  it('supports render prop (string + function), functional class, and functional style', () => {
    render(() => (
      <Field.Root>
        <Field.Item
          disabled
          data-testid="item-fn"
          class={(s) => (s.disabled ? 'item-dis' : 'item-en')}
          style={(s) => ({ opacity: s.disabled ? '0.6' : '1' })}
          render={(props, state) => <section {...props} data-state-dis={String(state.disabled)} />}
        >
          Body
        </Field.Item>
        <Field.Item data-testid="item-tag" render="li">
          List item
        </Field.Item>
      </Field.Root>
    ))

    const fnEl = screen.getByTestId('item-fn')
    expect(fnEl.tagName).toBe('SECTION')
    expect(fnEl.classList.contains('item-dis')).toBe(true)
    expect(fnEl.style.opacity).toBe('0.6')
    expect(fnEl.getAttribute('data-state-dis')).toBe('true')

    expect(screen.getByTestId('item-tag').tagName).toBe('LI')
  })
})
