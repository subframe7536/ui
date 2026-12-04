import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Meter } from '../index'

describe('<Meter.Root />', () => {
  function formatPercent(value: number) {
    return value.toLocaleString(undefined, { style: 'percent' })
  }

  it('sets the correct ARIA attributes and updates reactively', () => {
    const [val, setVal] = createSignal(30)

    render(() => (
      <Meter.Root value={val()}>
        <Meter.Label>Battery Level</Meter.Label>
        <Meter.Value data-testid="value" />
        <Meter.Track>
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>
    ))

    const meter = screen.getByRole('meter')
    expect(meter.getAttribute('aria-valuenow')).toBe('30')
    expect(meter.getAttribute('aria-valuemin')).toBe('0')
    expect(meter.getAttribute('aria-valuemax')).toBe('100')
    expect(meter.getAttribute('aria-valuetext')).toBe(formatPercent(0.3))
    expect(meter.getAttribute('aria-labelledby')).toBe(
      screen.getByText('Battery Level').getAttribute('id'),
    )
    expect(screen.getByTestId('indicator').style.width).toBe('30%')

    setVal(77)
    flush()
    expect(meter.getAttribute('aria-valuenow')).toBe('77')
    expect(screen.getByTestId('value').textContent).toBe(formatPercent(0.77))
    expect(screen.getByTestId('indicator').style.width).toBe('77%')
  })

  it('supports custom ranges, clamping, format, locale, and getAriaValueText', () => {
    const format: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD' }
    const expected = new Intl.NumberFormat('de-DE', format).format(100)
    const getAriaValueText = vi.fn<(...args: Array<any>) => any>(
      (formatted: string, raw: number) => `${formatted} (raw: ${raw})`,
    )

    render(() => (
      <Meter.Root value={150} locale="de-DE" format={format} getAriaValueText={getAriaValueText}>
        <Meter.Value data-testid="value" />
        <Meter.Track>
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>
    ))

    const meter = screen.getByRole('meter')
    expect(meter.getAttribute('aria-valuenow')).toBe('100')
    expect(screen.getByTestId('value').textContent).toBe(expected)
    expect(getAriaValueText).toHaveBeenLastCalledWith(expected, 150)
    expect(meter.getAttribute('aria-valuetext')).toBe(`${expected} (raw: 150)`)
    expect(screen.getByTestId('indicator').style.width).toBe('100%')
  })

  it('supports Meter.Value children render function', () => {
    render(() => (
      <Meter.Root value={45}>
        <Meter.Value data-testid="value">{(formatted, raw) => `${formatted} / ${raw}`}</Meter.Value>
      </Meter.Root>
    ))

    const el = screen.getByTestId('value')
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.textContent).toBe(`${formatPercent(0.45)} / 45`)
  })
})
