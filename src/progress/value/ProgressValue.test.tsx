import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Progress } from '../index'

describe('<Progress.Value />', () => {
  it('renders a span with aria-hidden="true" and forwards ref', () => {
    let capturedRef: HTMLSpanElement | undefined

    render(() => (
      <Progress.Root value={40}>
        <Progress.Value
          data-testid="value"
          ref={(el) => {
            capturedRef = el
          }}
        />
      </Progress.Root>
    ))

    const el = screen.getByTestId('value')
    expect(el.tagName).toBe('SPAN')
    expect(capturedRef).toBe(el)
    expect(el.getAttribute('aria-hidden')).toBe('true')
  })

  describe('prop: children', () => {
    it('renders the formatted percentage when children is not provided', () => {
      render(() => (
        <Progress.Root value={30}>
          <Progress.Value data-testid="value" />
        </Progress.Root>
      ))

      expect(screen.getByTestId('value').textContent).toBe(
        (0.3).toLocaleString(undefined, { style: 'percent' }),
      )
    })

    it('renders a formatted value when format is provided', () => {
      const format: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
      const expected = new Intl.NumberFormat(undefined, format).format(30)

      render(() => (
        <Progress.Root value={30} format={format}>
          <Progress.Value data-testid="value" />
        </Progress.Root>
      ))

      expect(screen.getByTestId('value').textContent).toBe(expected)
    })

    it('accepts a render function for numerical values', () => {
      const format: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
      const expected = new Intl.NumberFormat(undefined, format).format(30)
      const renderFn = vi.fn<(...args: Array<any>) => any>(
        (formatted: string | null, value: number | null) => `${formatted} (${value})`,
      )

      render(() => (
        <Progress.Root value={30} format={format}>
          <Progress.Value data-testid="value">{renderFn}</Progress.Value>
        </Progress.Root>
      ))

      expect(renderFn).toHaveBeenCalledWith(expected, 30)
      expect(screen.getByTestId('value').textContent).toBe(`${expected} (30)`)
    })

    it.each([null, Number.NaN])(
      'passes "indeterminate" to children render function for indeterminate value %s',
      (value) => {
        const renderFn = vi.fn<(...args: Array<any>) => any>(
          (formatted: string | null, raw: number | null) => `${formatted}:${String(raw)}`,
        )

        render(() => (
          <Progress.Root value={value}>
            <Progress.Value data-testid="value">{renderFn}</Progress.Value>
          </Progress.Root>
        ))

        expect(renderFn).toHaveBeenCalledWith('indeterminate', value)
        expect(screen.getByTestId('value').textContent).toBe(`indeterminate:${String(value)}`)
      },
    )
  })
})
