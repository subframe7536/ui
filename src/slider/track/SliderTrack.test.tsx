import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Slider } from '../index'

describe('<Slider.Track />', () => {
  it('renders a relatively positioned div with orientation and state data attributes', () => {
    render(() => (
      <Slider.Root defaultValue={50} orientation="vertical" disabled>
        <Slider.Control>
          <Slider.Track data-testid="track">
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const track = screen.getByTestId('track')
    expect(track.tagName).toBe('DIV')
    expect(track.style.position).toBe('relative')
    expect(track.getAttribute('data-orientation')).toBe('vertical')
    expect(track.getAttribute('data-disabled')).toBe('')
  })
})
