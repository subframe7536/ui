import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Fieldset, FieldsetLegendDataAttributes } from '../index'

describe('<Fieldset.Root />', () => {
  it('renders a fieldset linked via aria-labelledby to Fieldset.Legend', () => {
    render(() => (
      <Fieldset.Root>
        <Fieldset.Legend>Billing details</Fieldset.Legend>
        <input />
      </Fieldset.Root>
    ))

    const group = screen.getByRole('group')
    const legend = screen.getByText('Billing details')
    expect(group.tagName).toBe('FIELDSET')
    expect(legend.tagName).toBe('DIV')
    expect(group.getAttribute('aria-labelledby')).toBe(legend.id)
  })

  it('propagates disabled state and data-disabled to legend and nested fieldsets', () => {
    const [disabled, setDisabled] = createSignal(true)

    render(() => (
      <Fieldset.Root disabled={disabled()} data-testid="outer">
        <Fieldset.Legend data-testid="legend">Outer</Fieldset.Legend>
        <Fieldset.Root data-testid="inner">
          <Fieldset.Legend data-testid="inner-legend">Inner</Fieldset.Legend>
        </Fieldset.Root>
      </Fieldset.Root>
    ))

    const outer = screen.getByTestId('outer') as HTMLFieldSetElement
    const inner = screen.getByTestId('inner') as HTMLFieldSetElement
    const legend = screen.getByTestId('legend')
    const innerLegend = screen.getByTestId('inner-legend')

    expect(outer.disabled).toBe(true)
    expect(inner.disabled).toBe(true)
    expect(legend.hasAttribute(FieldsetLegendDataAttributes.disabled)).toBe(true)
    expect(innerLegend.hasAttribute(FieldsetLegendDataAttributes.disabled)).toBe(true)

    setDisabled(false)
    flush()
    expect(outer.disabled).toBe(false)
    expect(inner.disabled).toBe(false)
    expect(legend.hasAttribute(FieldsetLegendDataAttributes.disabled)).toBe(false)
  })
})
