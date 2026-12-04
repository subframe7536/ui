import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Slider } from '../index'

describe('<Slider.Value />', () => {
  it('renders formatted single and range values in an output element', () => {
    render(() => (
      <Slider.Root
        defaultValue={[20, 80]}
        locale="en-US"
        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
      >
        <Slider.Value data-testid="value" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const output = screen.getByTestId('value')
    expect(output.tagName).toBe('OUTPUT')
    expect(output.getAttribute('aria-live')).toBe('off')
    expect(output.textContent).toBe('$20 – $80')
    expect(output.getAttribute('for')).toBeTruthy()
  })

  it('supports render function children', () => {
    render(() => (
      <Slider.Root defaultValue={42}>
        <Slider.Value data-testid="value">
          {(formatted, raw) => `Formatted: ${formatted[0]} (${raw[0]})`}
        </Slider.Value>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    expect(screen.getByTestId('value').textContent).toBe('Formatted: 42 (42)')
  })
})
