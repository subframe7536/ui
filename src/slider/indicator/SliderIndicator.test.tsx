import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Slider } from '../index'

describe('<Slider.Indicator />', () => {
  it('computes width for single horizontal slider', () => {
    render(() => (
      <Slider.Root defaultValue={40}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator data-testid="indicator" />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.style.width).toBe('40%')
    expect(indicator.getAttribute('data-orientation')).toBe('horizontal')
  })

  it('computes start and width for range slider', () => {
    render(() => (
      <Slider.Root defaultValue={[20, 70]}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator data-testid="indicator" />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.style.width).toBe('50%')
    expect(indicator.style.getPropertyValue('inset-inline-start')).toBe('20%')
  })

  it('computes bottom and height for vertical slider', () => {
    render(() => (
      <Slider.Root defaultValue={[10, 60]} orientation="vertical">
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator data-testid="indicator" />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const indicator = screen.getByTestId('indicator')
    expect(indicator.style.bottom).toBe('10%')
    expect(indicator.style.height).toBe('50%')
  })
})
