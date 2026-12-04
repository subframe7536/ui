import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Progress } from '../index'

describe('<Progress.Value />', () => {
  it('renders formatted value by default and supports children render function', () => {
    const renderFn = vi.fn<(...args: Array<any>) => any>(
      (formatted: string | null, value: number | null) => `${formatted} (${value})`,
    )

    render(() => (
      <Progress.Root value={40}>
        <Progress.Value data-testid="value">{renderFn}</Progress.Value>
      </Progress.Root>
    ))

    const el = screen.getByTestId('value')
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(renderFn).toHaveBeenCalledWith((0.4).toLocaleString(undefined, { style: 'percent' }), 40)
  })

  it('passes "indeterminate" and null to children render function when indeterminate', () => {
    const renderFn = vi.fn<(...args: Array<any>) => any>(
      (formatted: string | null, value: number | null) => `${formatted}:${String(value)}`,
    )

    render(() => (
      <Progress.Root value={null}>
        <Progress.Value data-testid="value">{renderFn}</Progress.Value>
      </Progress.Root>
    ))

    expect(screen.getByTestId('value').textContent).toBe('indeterminate:null')
  })
})
