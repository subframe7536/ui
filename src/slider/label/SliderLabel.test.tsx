import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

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

  it('does not focus any input when clicking label of a range slider', () => {
    render(() => (
      <Slider.Root defaultValue={[20, 80]}>
        <Slider.Label data-testid="label">Price range</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const label = screen.getByTestId('label')
    const sliders = screen.getAllByRole('slider')
    fireEvent.click(label)
    expect(document.activeElement).not.toBe(sliders[0])
    expect(document.activeElement).not.toBe(sliders[1])
  })

  it('prevents text selection on double-click mousedown', () => {
    render(() => (
      <Slider.Root defaultValue={50}>
        <Slider.Label data-testid="label">Volume</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const label = screen.getByTestId('label')
    const dblMouseDown = new MouseEvent('mousedown', { bubbles: true, cancelable: true, detail: 2 })
    label.dispatchEvent(dblMouseDown)
    expect(dblMouseDown.defaultPrevented).toBe(true)
  })

  it('does not prevent default on single mousedown', () => {
    render(() => (
      <Slider.Root defaultValue={50}>
        <Slider.Label data-testid="label">Volume</Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const label = screen.getByTestId('label')
    const singleMouseDown = new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true,
      detail: 1,
    })
    label.dispatchEvent(singleMouseDown)
    expect(singleMouseDown.defaultPrevented).toBe(false)
  })

  it('reflects state data attributes and supports class and style functions', () => {
    render(() => (
      <Slider.Root defaultValue={50} orientation="vertical" disabled>
        <Slider.Label
          data-testid="label"
          class={(state) => (state.disabled ? 'is-disabled' : 'is-enabled')}
          style={(state) => ({ opacity: state.disabled ? '0.5' : '1' })}
        >
          Volume
        </Slider.Label>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const label = screen.getByTestId('label')
    expect(label.getAttribute('data-orientation')).toBe('vertical')
    expect(label.getAttribute('data-disabled')).toBe('')
    expect(label.className).toBe('is-disabled')
    expect(label.style.opacity).toBe('0.5')
  })

  it('clears aria-labelledby on Slider.Root when Slider.Label unmounts', () => {
    const [showLabel, setShowLabel] = createSignal(true)

    render(() => (
      <Slider.Root defaultValue={50} data-testid="root">
        <Show when={showLabel()}>
          <Slider.Label data-testid="label">Volume</Slider.Label>
        </Show>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.getAttribute('aria-labelledby')).toBeTruthy()

    setShowLabel(false)
    flush()
    expect(root.getAttribute('aria-labelledby')).toBeNull()
  })

  describe('prop: render', () => {
    it('renders a custom intrinsic element when given a tag string', () => {
      render(() => (
        <Slider.Root defaultValue={50} data-testid="root">
          <Slider.Label render="span" data-testid="label">
            Volume
          </Slider.Label>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))

      const label = screen.getByTestId('label')
      expect(label.tagName).toBe('SPAN')
      expect(screen.getByTestId('root').getAttribute('aria-labelledby')).toBe(label.id)
    })

    it('renders a custom element via render function with state and preserves click behavior', () => {
      const onClick = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Slider.Root defaultValue={50} orientation="vertical">
          <Slider.Label
            data-testid="label"
            onClick={onClick}
            render={(props, state) => (
              <label {...props} data-custom-orientation={state.orientation} />
            )}
          >
            Volume
          </Slider.Label>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))

      const label = screen.getByTestId('label')
      const slider = screen.getByRole('slider')
      expect(label.tagName).toBe('LABEL')
      expect(label.getAttribute('data-custom-orientation')).toBe('vertical')

      fireEvent.click(label)
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(document.activeElement).toBe(slider)
    })
  })
})
