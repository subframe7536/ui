import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { RadioGroup } from '../../radio-group'
import { Radio, RadioIndicatorDataAttributes } from '../index'

describe('<Radio.Indicator />', () => {
  it('renders a span element by default and forwards ref', () => {
    let capturedRef: HTMLSpanElement | undefined

    render(() => (
      <RadioGroup defaultValue="a">
        <Radio.Root value="a" aria-label="A">
          <Radio.Indicator
            data-testid="indicator"
            ref={(el) => {
              capturedRef = el
            }}
          />
        </Radio.Root>
      </RadioGroup>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('SPAN')
    expect(capturedRef).toBe(indicator)
    expect(indicator.hasAttribute(RadioIndicatorDataAttributes.checked)).toBe(true)
    expect(indicator.hasAttribute(RadioIndicatorDataAttributes.unchecked)).toBe(false)
  })

  it('unmounts when unchecked and remounts when checked by default', () => {
    const [value, setValue] = createSignal('a')

    render(() => (
      <div>
        <button type="button" onClick={() => setValue('b')}>
          Select B
        </button>
        <button type="button" onClick={() => setValue('a')}>
          Select A
        </button>
        <RadioGroup value={value()}>
          <Radio.Root value="a" aria-label="A">
            <Radio.Indicator data-testid="indicator-a" />
          </Radio.Root>
          <Radio.Root value="b" aria-label="B">
            <Radio.Indicator data-testid="indicator-b" />
          </Radio.Root>
        </RadioGroup>
      </div>
    ))

    expect(screen.getByTestId('indicator-a')).toBeTruthy()
    expect(screen.queryByTestId('indicator-b')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Select B' }))
    expect(screen.queryByTestId('indicator-a')).toBeNull()
    expect(screen.getByTestId('indicator-b')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Select A' }))
    expect(screen.getByTestId('indicator-a')).toBeTruthy()
    expect(screen.queryByTestId('indicator-b')).toBeNull()
  })

  it('stays mounted when keepMounted is true and mirrors checked/unchecked data attributes', () => {
    render(() => (
      <RadioGroup defaultValue="a">
        <Radio.Root value="a" aria-label="A">
          <Radio.Indicator keepMounted data-testid="ind-a" />
        </Radio.Root>
        <Radio.Root value="b" aria-label="B">
          <Radio.Indicator
            keepMounted
            data-testid="ind-b"
            class={(state) => (state.checked ? 'is-on' : 'is-off')}
          />
        </Radio.Root>
      </RadioGroup>
    ))

    const indB = screen.getByTestId('ind-b')
    expect(indB.classList.contains('is-off')).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.unchecked)).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.checked)).toBe(false)

    fireEvent.click(screen.getByRole('radio', { name: 'B' }))
    expect(indB.classList.contains('is-on')).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.checked)).toBe(true)
    expect(indB.hasAttribute(RadioIndicatorDataAttributes.unchecked)).toBe(false)
  })

  it('supports custom render, reactive style, and dynamic keepMounted', () => {
    const [keepMounted, setKeepMounted] = createSignal(true)

    render(() => (
      <RadioGroup defaultValue="a">
        <Radio.Root value="a" aria-label="A" />
        <Radio.Root value="b" aria-label="B">
          <Radio.Indicator
            keepMounted={keepMounted()}
            style={(state) => ({ opacity: state.checked ? '1' : '0' })}
            render={(props, state) => (
              <div {...props} data-testid="custom-ind" data-checked-state={String(state.checked)} />
            )}
          />
        </Radio.Root>
      </RadioGroup>
    ))

    const indicator = screen.getByTestId('custom-ind')
    expect(indicator.tagName).toBe('DIV')
    expect(indicator.style.opacity).toBe('0')
    expect(indicator.getAttribute('data-checked-state')).toBe('false')

    setKeepMounted(false)
    flush()
    expect(screen.queryByTestId('custom-ind')).toBeNull()
  })

  it('throws when rendered outside Radio.Root', () => {
    expect(() => render(() => <Radio.Indicator />)).toThrow(/RadioRootContext is missing/)
  })
})
