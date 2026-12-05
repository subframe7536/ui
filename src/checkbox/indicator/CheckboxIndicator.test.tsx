import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Field } from '../../field'
import { Checkbox, CheckboxIndicatorDataAttributes } from '../index'

describe('<Checkbox.Indicator />', () => {
  it('throws when rendered outside Checkbox.Root', () => {
    expect(() => render(() => <Checkbox.Indicator />)).toThrow(/CheckboxRootContext is missing/)
  })

  it('is not mounted by default when checkbox is unchecked', () => {
    render(() => (
      <Checkbox.Root aria-label="Accept">
        <Checkbox.Indicator data-testid="indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
    ))

    expect(screen.queryByTestId('indicator')).toBeNull()
  })

  it('mounts when checkbox is checked via click and unmounts when unchecked', () => {
    render(() => (
      <Checkbox.Root aria-label="Accept">
        <Checkbox.Indicator data-testid="indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Accept' })
    expect(screen.queryByTestId('indicator')).toBeNull()

    fireEvent.click(box)
    flush()
    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('SPAN')
    expect(indicator.textContent).toBe('✓')
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(false)

    fireEvent.click(box)
    flush()
    expect(screen.queryByTestId('indicator')).toBeNull()
  })

  it('mounts immediately when defaultChecked is true', () => {
    render(() => (
      <Checkbox.Root aria-label="Accept" defaultChecked>
        <Checkbox.Indicator data-testid="indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator).toBeTruthy()
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(true)
  })

  it('mounts when checkbox is indeterminate and sets data-indeterminate', () => {
    render(() => (
      <Checkbox.Root aria-label="Select all" indeterminate>
        <Checkbox.Indicator data-testid="indicator">-</Checkbox.Indicator>
      </Checkbox.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator).toBeTruthy()
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.indeterminate)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(false)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(false)
  })

  describe('prop: keepMounted', () => {
    it('stays mounted when unchecked and mirrors checked/unchecked data attributes', () => {
      render(() => (
        <Checkbox.Root aria-label="Toggle">
          <Checkbox.Indicator
            keepMounted
            data-testid="indicator"
            class={(state) => (state.checked ? 'is-checked' : 'is-unchecked')}
          >
            ✓
          </Checkbox.Indicator>
        </Checkbox.Root>
      ))

      const box = screen.getByRole('checkbox', { name: 'Toggle' })
      const indicator = screen.getByTestId('indicator')

      expect(indicator.classList.contains('is-unchecked')).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(false)

      fireEvent.click(box)
      flush()
      expect(indicator.classList.contains('is-checked')).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.checked)).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(false)
    })

    it('preserves the same DOM element instance across check/uncheck toggles', () => {
      render(() => (
        <Checkbox.Root aria-label="Persist">
          <Checkbox.Indicator keepMounted data-testid="indicator" />
        </Checkbox.Root>
      ))

      const box = screen.getByRole('checkbox', { name: 'Persist' })
      const initialEl = screen.getByTestId('indicator')

      fireEvent.click(box)
      flush()
      expect(screen.getByTestId('indicator')).toBe(initialEl)

      fireEvent.click(box)
      flush()
      expect(screen.getByTestId('indicator')).toBe(initialEl)
    })

    it('updates data-indeterminate dynamically while staying mounted', () => {
      const [indeterminate, setIndeterminate] = createSignal(false)
      render(() => (
        <Checkbox.Root aria-label="Dynamic" indeterminate={indeterminate()}>
          <Checkbox.Indicator keepMounted data-testid="indicator" />
        </Checkbox.Root>
      ))

      const indicator = screen.getByTestId('indicator')
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.indeterminate)).toBe(false)

      setIndeterminate(true)
      flush()
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.indeterminate)).toBe(true)
      expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.unchecked)).toBe(false)
    })
  })

  it('mirrors disabled, readOnly, and required data attributes from Checkbox.Root', () => {
    render(() => (
      <Checkbox.Root aria-label="Meta" defaultChecked disabled readOnly required>
        <Checkbox.Indicator data-testid="indicator" />
      </Checkbox.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.disabled)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.readonly)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.required)).toBe(true)
  })

  it('mirrors Field state data attributes (focused, touched, dirty, filled, invalid)', () => {
    render(() => (
      <Field.Root name="agree" invalid>
        <Field.Label>Agree</Field.Label>
        <Checkbox.Root>
          <Checkbox.Indicator keepMounted data-testid="indicator" />
        </Checkbox.Root>
      </Field.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Agree' })
    const indicator = screen.getByTestId('indicator')

    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.invalid)).toBe(true)

    fireEvent.focus(box)
    flush()
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.focused)).toBe(true)

    fireEvent.click(box)
    flush()
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.dirty)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.filled)).toBe(true)

    fireEvent.blur(box)
    flush()
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.touched)).toBe(true)
    expect(indicator.hasAttribute(CheckboxIndicatorDataAttributes.focused)).toBe(false)
  })

  it('supports style callback receiving indicator state', () => {
    render(() => (
      <Checkbox.Root aria-label="Styled">
        <Checkbox.Indicator
          keepMounted
          data-testid="indicator"
          style={(state) => ({
            opacity: state.checked ? '1' : '0',
          })}
        />
      </Checkbox.Root>
    ))

    const box = screen.getByRole('checkbox', { name: 'Styled' })
    const indicator = screen.getByTestId('indicator')
    expect(indicator.style.opacity).toBe('0')

    fireEvent.click(box)
    flush()
    expect(indicator.style.opacity).toBe('1')
  })

  it('supports string and function render props and forwards ref', () => {
    let refEl: HTMLSpanElement | undefined
    render(() => (
      <>
        <Checkbox.Root aria-label="String render" defaultChecked>
          <Checkbox.Indicator
            render="div"
            data-testid="div-indicator"
            ref={(el) => {
              refEl = el
            }}
          />
        </Checkbox.Root>
        <Checkbox.Root aria-label="Fn render" defaultChecked>
          <Checkbox.Indicator
            render={(props, state) => (
              <strong
                {...props}
                data-testid="fn-indicator"
                data-state-checked={String(state.checked)}
              >
                OK
              </strong>
            )}
          />
        </Checkbox.Root>
      </>
    ))

    const divInd = screen.getByTestId('div-indicator')
    expect(divInd.tagName).toBe('DIV')
    expect(refEl).toBe(divInd)

    const fnInd = screen.getByTestId('fn-indicator')
    expect(fnInd.tagName).toBe('STRONG')
    expect(fnInd.getAttribute('data-state-checked')).toBe('true')
    expect(fnInd.textContent).toBe('OK')
  })

  it('renders empty without default icon when no children are provided', () => {
    render(() => (
      <Checkbox.Root aria-label="Empty indicator" defaultChecked>
        <Checkbox.Indicator data-testid="empty-indicator" />
      </Checkbox.Root>
    ))

    const ind = screen.getByTestId('empty-indicator')
    expect(ind.textContent).toBe('')
    expect(ind.childNodes.length).toBe(0)
  })

  it('updates function render state reactively when transitioning from indeterminate to checked', () => {
    const [indeterminate, setIndeterminate] = createSignal(true)
    const [checked, setChecked] = createSignal(false)

    render(() => (
      <Checkbox.Root aria-label="Parent" checked={checked()} indeterminate={indeterminate()}>
        <Checkbox.Indicator
          data-testid="reactive-indicator"
          render={(props, state) => (
            <span {...props}>{state.indeterminate ? 'minus' : 'check'}</span>
          )}
        />
      </Checkbox.Root>
    ))

    const ind = screen.getByTestId('reactive-indicator')
    expect(ind.textContent).toBe('minus')

    setIndeterminate(false)
    setChecked(true)
    flush()

    expect(ind.textContent).toBe('check')
  })
})
