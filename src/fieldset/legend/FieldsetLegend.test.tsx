import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Fieldset, FieldsetLegendDataAttributes } from '../index'

describe('<Fieldset.Legend />', () => {
  it('renders a div and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <Fieldset.Root>
        <Fieldset.Legend
          data-testid="legend"
          ref={(el) => {
            capturedRef = el
          }}
        >
          Legend
        </Fieldset.Legend>
      </Fieldset.Root>
    ))

    const legend = screen.getByTestId('legend')
    expect(legend.tagName).toBe('DIV')
    expect(capturedRef).toBe(legend)
  })

  it('sets aria-labelledby on the fieldset automatically', () => {
    render(() => (
      <Fieldset.Root>
        <Fieldset.Legend data-testid="legend">Legend</Fieldset.Legend>
      </Fieldset.Root>
    ))

    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe(
      screen.getByTestId('legend').id,
    )
  })

  it('supports custom id and reflects it in aria-labelledby', () => {
    render(() => (
      <Fieldset.Root>
        <Fieldset.Legend id="custom-legend">Profile</Fieldset.Legend>
      </Fieldset.Root>
    ))

    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom-legend')
  })

  it('reflects the disabled state', () => {
    render(() => (
      <Fieldset.Root disabled>
        <Fieldset.Legend data-testid="legend">Legend</Fieldset.Legend>
      </Fieldset.Root>
    ))

    expect(screen.getByTestId('legend').hasAttribute(FieldsetLegendDataAttributes.disabled)).toBe(
      true,
    )
  })

  it('updates and clears the legend association', () => {
    function App() {
      const [legendId, setLegendId] = createSignal('legend-a')
      const [showLegend, setShowLegend] = createSignal(true)

      return (
        <>
          <Fieldset.Root>
            <Show when={showLegend()}>
              <Fieldset.Legend id={legendId()}>Legend</Fieldset.Legend>
            </Show>
          </Fieldset.Root>
          <button type="button" onClick={() => setLegendId('legend-b')}>
            Change id
          </button>
          <button type="button" onClick={() => setShowLegend(false)}>
            Remove legend
          </button>
        </>
      )
    }

    render(() => <App />)

    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('legend-a')
    fireEvent.click(screen.getByRole('button', { name: 'Change id' }))
    expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('legend-b')
    fireEvent.click(screen.getByRole('button', { name: 'Remove legend' }))
    expect(screen.getByRole('group').hasAttribute('aria-labelledby')).toBe(false)
  })

  it('does not set aria-labelledby when legend is absent', () => {
    render(() => <Fieldset.Root data-testid="fieldset" />)

    expect(screen.getByTestId('fieldset').hasAttribute('aria-labelledby')).toBe(false)
  })

  it('throws when rendered outside Fieldset.Root', () => {
    expect(() => render(() => <Fieldset.Legend>Orphan</Fieldset.Legend>)).toThrow(
      /FieldsetRootContext is missing/,
    )
  })

  describe('prop: render', () => {
    it('labels the fieldset with the id of the render element', () => {
      render(() => (
        <Fieldset.Root>
          <Fieldset.Legend render={(props) => <div {...props} id="custom" />}>
            Legend
          </Fieldset.Legend>
        </Fieldset.Root>
      ))

      expect(screen.getByText('Legend').getAttribute('id')).toBe('custom')
      expect(screen.getByRole('group').getAttribute('aria-labelledby')).toBe('custom')
    })

    it('does not reference a missing id when the render element removes it', () => {
      render(() => (
        <Fieldset.Root>
          <Fieldset.Legend render={(props) => <div {...props} id={undefined} />}>
            Legend
          </Fieldset.Legend>
        </Fieldset.Root>
      ))

      expect(screen.getByText('Legend').hasAttribute('id')).toBe(false)
      expect(screen.getByRole('group').hasAttribute('aria-labelledby')).toBe(false)
    })
  })
})
