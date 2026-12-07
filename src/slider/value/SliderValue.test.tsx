import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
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

  it('renders a single unformatted value by default', () => {
    render(() => (
      <Slider.Root defaultValue={35}>
        <Slider.Value data-testid="value" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    expect(screen.getByTestId('value').textContent).toBe('35')
  })

  it('updates displayed text reactively when slider value changes', () => {
    render(() => (
      <Slider.Root defaultValue={40}>
        <Slider.Value data-testid="value" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const output = screen.getByTestId('value')
    const slider = screen.getByRole('slider')
    expect(output.textContent).toBe('40')

    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(output.textContent).toBe('41')
  })

  it('sets the for attribute to space-separated thumb input IDs', () => {
    render(() => (
      <Slider.Root defaultValue={[10, 90]}>
        <Slider.Value data-testid="value" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const output = screen.getByTestId('value')
    const sliders = screen.getAllByRole('slider')
    expect(output.getAttribute('for')).toBe(`${sliders[0]!.id} ${sliders[1]!.id}`)
  })

  it('allows overriding aria-live', () => {
    render(() => (
      <Slider.Root defaultValue={50}>
        <Slider.Value data-testid="value" aria-live="polite" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    expect(screen.getByTestId('value').getAttribute('aria-live')).toBe('polite')
  })

  it('formats values using locale and Intl.NumberFormatOptions', () => {
    render(() => (
      <Slider.Root
        defaultValue={0.5}
        min={0}
        max={1}
        step={0.1}
        locale="en-US"
        format={{ style: 'percent' }}
      >
        <Slider.Value data-testid="value" />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    expect(screen.getByTestId('value').textContent).toBe('50%')
  })

  it('exposes state data attributes and supports class, style, and render props', () => {
    render(() => (
      <Slider.Root defaultValue={50} orientation="vertical" disabled>
        <Slider.Value
          data-testid="value"
          render={(p) => <span {...p} />}
          class={(state) => `val-${state.orientation}`}
          style={(state) => ({ 'font-weight': state.disabled ? '400' : '700' })}
        />
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const el = screen.getByTestId('value')
    expect(el.tagName).toBe('SPAN')
    expect(el.getAttribute('data-orientation')).toBe('vertical')
    expect(el.getAttribute('data-disabled')).toBe('')
    expect(el.className).toBe('val-vertical')
    expect(el.style.fontWeight).toBe('400')
  })

  describe('prop: children', () => {
    it('supports render function children with formatted and raw values', () => {
      render(() => (
        <Slider.Root
          defaultValue={[20, 80]}
          locale="en-US"
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        >
          <Slider.Value data-testid="value">
            {(formatted, raw) => `${formatted[0]} (${raw[0]}) to ${formatted[1]} (${raw[1]})`}
          </Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb index={0} />
              <Slider.Thumb index={1} />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))

      expect(screen.getByTestId('value').textContent).toBe('$20 (20) to $80 (80)')
    })

    it('updates render function children when controlled value changes', () => {
      const [val, setVal] = createSignal(15)

      render(() => (
        <Slider.Root value={val()}>
          <Slider.Value data-testid="value">
            {(formatted, raw) => `Current: ${formatted[0]} / raw=${raw[0]}`}
          </Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))

      expect(screen.getByTestId('value').textContent).toBe('Current: 15 / raw=15')

      setVal(65)
      flush()
      expect(screen.getByTestId('value').textContent).toBe('Current: 65 / raw=65')
    })

    it('renders default formatted output when children is null', () => {
      render(() => (
        <Slider.Root defaultValue={42}>
          <Slider.Value data-testid="value">{null}</Slider.Value>
          <Slider.Control>
            <Slider.Track>
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))

      expect(screen.getByTestId('value').textContent).toBe('42')
    })
  })
})
