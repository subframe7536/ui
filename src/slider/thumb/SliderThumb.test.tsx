import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { Slider } from '../index'

describe('<Slider.Thumb />', () => {
  it('renders thumb with data-index and nested range input with ARIA attributes', () => {
    render(() => (
      <Slider.Root defaultValue={[25, 75]} min={0} max={100}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb
              data-testid="thumb-0"
              index={0}
              getAriaLabel={(i) => `Thumb ${i}`}
              getAriaValueText={(formatted, _val, i) => `${formatted} (${i})`}
            />
            <Slider.Thumb data-testid="thumb-1" index={1} getAriaLabel={(i) => `Thumb ${i}`} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    expect(screen.getByTestId('thumb-0').getAttribute('data-index')).toBe('0')
    expect(screen.getByTestId('thumb-1').getAttribute('data-index')).toBe('1')

    const sliders = screen.getAllByRole('slider')
    expect(sliders[0]!.getAttribute('aria-label')).toBe('Thumb 0')
    expect(sliders[0]!.getAttribute('aria-valuetext')).toBe('25 (0)')
    expect(sliders[1]!.getAttribute('aria-label')).toBe('Thumb 1')
    expect(sliders[1]!.getAttribute('aria-valuetext')).toBe('75 end range')
  })

  it('handles Arrow, Shift+Arrow, PageUp/PageDown, Home/End, and minStepsBetweenValues', () => {
    render(() => (
      <Slider.Root defaultValue={[30, 60]} step={5} largeStep={15} minStepsBetweenValues={2}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const [low, high] = screen.getAllByRole('slider') as Array<HTMLInputElement>

    fireEvent.keyDown(low!, { key: 'ArrowRight' })
    expect(low!.value).toBe('35')

    fireEvent.keyDown(low!, { key: 'PageUp' })
    expect(low!.value).toBe('50')

    // Blocked by minStepsBetweenValues=2 (min gap = 10, high=60 => max low=50)
    fireEvent.keyDown(low!, { key: 'ArrowRight' })
    expect(low!.value).toBe('50')

    // Home jumps to min (0)
    fireEvent.keyDown(low!, { key: 'Home' })
    expect(low!.value).toBe('0')

    // End on low thumb jumps to high - step * minStepsBetweenValues = 50
    fireEvent.keyDown(low!, { key: 'End' })
    expect(low!.value).toBe('50')

    // Shift + ArrowUp on high thumb uses largeStep (15)
    fireEvent.keyDown(high!, { key: 'ArrowUp', shiftKey: true })
    expect(high!.value).toBe('75')
  })

  it('mirrors ArrowLeft and ArrowRight in RTL direction', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <Slider.Root defaultValue={50}>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </DirectionProvider>
    ))

    const slider = screen.getByRole('slider') as HTMLInputElement
    fireEvent.keyDown(slider, { key: 'ArrowLeft' })
    expect(slider.value).toBe('51')

    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(slider.value).toBe('50')
  })
})
