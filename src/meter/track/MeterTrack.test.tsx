import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Meter } from '../index'

describe('<Meter.Track />', () => {
  it('renders a div element, forwards ref, and passes through attributes', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <Meter.Root value={30}>
        <Meter.Track
          data-testid="track"
          ref={(el) => {
            capturedRef = el
          }}
        >
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>
    ))

    const track = screen.getByTestId('track')
    expect(track.tagName).toBe('DIV')
    expect(capturedRef).toBe(track)
    expect(track.contains(screen.getByTestId('indicator'))).toBe(true)
  })

  it('supports string and function render props with functional class and style', () => {
    render(() => (
      <Meter.Root value={30}>
        <Meter.Track render="section" data-testid="tag-track" />
        <Meter.Track
          class={() => 'track-cls'}
          style={() => ({ height: '8px' })}
          render={(props) => <div {...props} data-testid="fn-track" />}
        />
      </Meter.Root>
    ))

    expect(screen.getByTestId('tag-track').tagName).toBe('SECTION')

    const fnTrack = screen.getByTestId('fn-track')
    expect(fnTrack.className).toBe('track-cls')
    expect(fnTrack.style.height).toBe('8px')
  })
})
