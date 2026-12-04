import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Slider } from '../index'

describe('<Slider.Label />', () => {
  it('associates label with Slider.Root and Slider.Thumb via aria-labelledby', () => {
    render(() => (
      <Slider.Root defaultValue={50} data-testid="root">
        <Slider.Label data-testid="label">Volume</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const root = screen.getByTestId('root')
    const label = screen.getByTestId('label')
    const slider = screen.getByRole('slider')

    expect(label.id).toBeTruthy()
    expect(root.getAttribute('aria-labelledby')).toBe(label.id)
    expect(slider.getAttribute('aria-labelledby')).toBe(label.id)
  })

  it('focuses single slider input when label is clicked', () => {
    render(() => (
      <Slider.Root defaultValue={50}>
        <Slider.Label data-testid="label">Volume</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const label = screen.getByTestId('label')
    const slider = screen.getByRole('slider')
    fireEvent.click(label)
    expect(document.activeElement).toBe(slider)
  })
})
