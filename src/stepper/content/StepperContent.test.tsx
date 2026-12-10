import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Stepper, StepperContentDataAttributes } from '../index'

describe('<Stepper.Content />', () => {
  it('links Trigger aria-controls and Content aria-labelledby, and unmounts inactive panels by default', () => {
    render(() => (
      <Stepper.Root defaultValue={0}>
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger data-testid="t-1">Step 2</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0} data-testid="c-0">
          Panel 0
        </Stepper.Content>
        <Stepper.Content value={1} data-testid="c-1">
          Panel 1
        </Stepper.Content>
      </Stepper.Root>
    ))

    const t0 = screen.getByTestId('t-0')
    const c0 = screen.getByTestId('c-0')

    expect(c0.getAttribute('role')).toBe('region')
    expect(t0.getAttribute('aria-controls')).toBe(c0.id)
    expect(c0.getAttribute('aria-labelledby')).toBe(t0.id)
    expect(c0.hasAttribute('hidden')).toBe(false)
    expect(c0.hasAttribute(StepperContentDataAttributes.hidden)).toBe(false)
    expect(c0.getAttribute(StepperContentDataAttributes.status)).toBe('active')
    expect(screen.queryByTestId('c-1')).toBeNull()

    fireEvent.click(screen.getByTestId('t-1'))
    expect(screen.queryByTestId('c-0')).toBeNull()
    const c1 = screen.getByTestId('c-1')
    expect(c1.getAttribute('aria-labelledby')).toBe(screen.getByTestId('t-1').id)
    expect(screen.getByTestId('t-1').getAttribute('aria-controls')).toBe(c1.id)
  })

  it('keeps inactive panels mounted in DOM with hidden and data-hidden when keepMounted is true', () => {
    render(() => (
      <Stepper.Root defaultValue={0}>
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger data-testid="t-1">Step 2</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0} keepMounted data-testid="c-0">
          Panel 0
        </Stepper.Content>
        <Stepper.Content value={1} keepMounted data-testid="c-1">
          Panel 1
        </Stepper.Content>
      </Stepper.Root>
    ))

    const c0 = screen.getByTestId('c-0')
    const c1 = screen.getByTestId('c-1')

    expect(c0.hasAttribute('hidden')).toBe(false)
    expect(c0.hasAttribute(StepperContentDataAttributes.hidden)).toBe(false)
    expect(c1.hasAttribute('hidden')).toBe(true)
    expect(c1.hasAttribute(StepperContentDataAttributes.hidden)).toBe(true)
    expect(screen.getByTestId('t-1').getAttribute('aria-controls')).toBe(c1.id)

    fireEvent.click(screen.getByTestId('t-1'))
    expect(c0.hasAttribute('hidden')).toBe(true)
    expect(c0.hasAttribute(StepperContentDataAttributes.hidden)).toBe(true)
    expect(c0.getAttribute(StepperContentDataAttributes.status)).toBe('completed')
    expect(c1.hasAttribute('hidden')).toBe(false)
    expect(c1.hasAttribute(StepperContentDataAttributes.hidden)).toBe(false)
  })
})
