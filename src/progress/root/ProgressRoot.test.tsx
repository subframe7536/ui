import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Progress } from '../index'
import type { ProgressRoot } from '../index'

function formatPercent(value: number): string {
  return value.toLocaleString(undefined, { style: 'percent' })
}

function TestProgress(props: ProgressRoot.Props) {
  return (
    <Progress.Root {...props}>
      <Progress.Label data-testid="label">Upload progress</Progress.Label>
      <Progress.Value data-testid="value" />
      <Progress.Track data-testid="track">
        <Progress.Indicator data-testid="indicator" />
      </Progress.Track>
    </Progress.Root>
  )
}

describe('<Progress.Root />', () => {
  it('sets the correct ARIA attributes and updates reactively', () => {
    const [value, setValue] = createSignal<number | null>(30)
    render(() => <TestProgress value={value()} />)

    const progressbar = screen.getByRole('progressbar')
    const label = screen.getByTestId('label')

    expect(progressbar.getAttribute('aria-valuenow')).toBe('30')
    expect(progressbar.getAttribute('aria-valuemin')).toBe('0')
    expect(progressbar.getAttribute('aria-valuemax')).toBe('100')
    expect(progressbar.getAttribute('aria-valuetext')).toBe(formatPercent(0.3))
    expect(progressbar.getAttribute('aria-labelledby')).toBe(label.getAttribute('id'))

    setValue(77)
    flush()
    expect(progressbar.getAttribute('aria-valuenow')).toBe('77')
  })

  it('keeps every composed part synchronized through indeterminate -> progressing -> complete', () => {
    const [value, setValue] = createSignal<number | null>(null)
    render(() => <TestProgress value={value()} />)

    const progressbar = screen.getByRole('progressbar')
    const valueEl = screen.getByTestId('value')
    const indicator = screen.getByTestId('indicator')
    const parts = [
      progressbar,
      screen.getByTestId('label'),
      valueEl,
      screen.getByTestId('track'),
      indicator,
    ]

    for (const part of parts) {
      expect(part.hasAttribute('data-indeterminate')).toBe(true)
      expect(part.hasAttribute('data-progressing')).toBe(false)
      expect(part.hasAttribute('data-complete')).toBe(false)
    }
    expect(progressbar.hasAttribute('aria-valuenow')).toBe(false)
    expect(progressbar.getAttribute('aria-valuetext')).toBe('indeterminate progress')
    expect(valueEl.textContent).toBe('')
    expect(indicator.style.width).toBe('')

    setValue(50)
    flush()
    for (const part of parts) {
      expect(part.hasAttribute('data-indeterminate')).toBe(false)
      expect(part.hasAttribute('data-progressing')).toBe(true)
      expect(part.hasAttribute('data-complete')).toBe(false)
    }
    expect(indicator.style.width).toBe('50%')

    setValue(100)
    flush()
    for (const part of parts) {
      expect(part.hasAttribute('data-indeterminate')).toBe(false)
      expect(part.hasAttribute('data-progressing')).toBe(false)
      expect(part.hasAttribute('data-complete')).toBe(true)
    }
    expect(indicator.style.width).toBe('100%')
  })

  it('clamps custom ranges, formats with Intl.NumberFormat, and supports getAriaValueText', () => {
    const format: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
    const expected = new Intl.NumberFormat('de-DE', format).format(40)
    const getAriaValueText = vi.fn<(...args: Array<any>) => any>(
      (formattedValue: string, rawValue: number | null) => `${formattedValue} (${rawValue})`,
    )

    render(() => (
      <Progress.Root
        min={20}
        max={40}
        value={50}
        locale="de-DE"
        format={format}
        getAriaValueText={getAriaValueText}
      >
        <Progress.Value data-testid="value" />
        <Progress.Track>
          <Progress.Indicator data-testid="indicator" />
        </Progress.Track>
      </Progress.Root>
    ))

    const progressbar = screen.getByRole('progressbar')
    expect(progressbar.getAttribute('aria-valuenow')).toBe('40')
    expect(screen.getByTestId('value').textContent).toBe(expected)
    expect(screen.getByTestId('indicator').style.width).toBe('100%')
    expect(getAriaValueText).toHaveBeenLastCalledWith(expected, 50)
    expect(progressbar.getAttribute('aria-valuetext')).toBe(`${expected} (50)`)
  })
})
