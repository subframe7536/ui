import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import {
  Stepper,
  StepperIndicatorDataAttributes,
  StepperItemDataAttributes,
  StepperRootCssVars,
  StepperRootDataAttributes,
  StepperSeparatorDataAttributes,
  StepperTriggerDataAttributes,
} from '../index'
import type { StepperRootChangeEventDetails, StepperValue } from '../index'

describe('<Stepper.Root />', () => {
  it('renders default structure, ARIA attributes, data attributes, CSS vars, and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <Stepper.Root
        data-testid="root"
        ref={(el) => {
          capturedRef = el
        }}
      >
        <Stepper.List data-testid="list">
          <Stepper.Item value={0} data-testid="item-0">
            <Stepper.Trigger data-testid="trigger-0">
              <Stepper.Indicator data-testid="indicator-0">1</Stepper.Indicator>
              <Stepper.Title data-testid="title-0">Account</Stepper.Title>
              <Stepper.Description data-testid="desc-0">Create credentials</Stepper.Description>
            </Stepper.Trigger>
            <Stepper.Separator data-testid="sep-0" />
          </Stepper.Item>
          <Stepper.Item value={1} data-testid="item-1">
            <Stepper.Trigger data-testid="trigger-1">
              <Stepper.Indicator data-testid="indicator-1">2</Stepper.Indicator>
              <Stepper.Title>Profile</Stepper.Title>
            </Stepper.Trigger>
            <Stepper.Separator data-testid="sep-1" />
          </Stepper.Item>
          <Stepper.Item value={2} data-testid="item-2">
            <Stepper.Trigger data-testid="trigger-2">
              <Stepper.Indicator data-testid="indicator-2">3</Stepper.Indicator>
              <Stepper.Title>Review</Stepper.Title>
            </Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0}>Account Content</Stepper.Content>
        <Stepper.Content value={1}>Profile Content</Stepper.Content>
        <Stepper.Content value={2}>Review Content</Stepper.Content>
      </Stepper.Root>
    ))

    const root = screen.getByTestId('root')
    const item0 = screen.getByTestId('item-0')
    const item1 = screen.getByTestId('item-1')
    const trigger0 = screen.getByTestId('trigger-0')
    const trigger1 = screen.getByTestId('trigger-1')
    const indicator0 = screen.getByTestId('indicator-0')
    const sep0 = screen.getByTestId('sep-0')

    expect(root.tagName).toBe('DIV')
    expect(capturedRef).toBe(root)
    expect(root.getAttribute(StepperRootDataAttributes.orientation)).toBe('horizontal')
    expect(root.hasAttribute(StepperRootDataAttributes.linear)).toBe(false)
    expect(root.hasAttribute(StepperRootDataAttributes.disabled)).toBe(false)

    expect(root.style.getPropertyValue(StepperRootCssVars.stepperIndex)).toBe('0')
    expect(root.style.getPropertyValue(StepperRootCssVars.stepperCount)).toBe('3')
    expect(root.style.getPropertyValue(StepperRootCssVars.stepperProgress)).toBe('0')

    expect(item0.getAttribute(StepperItemDataAttributes.status)).toBe('active')
    expect(item0.hasAttribute(StepperItemDataAttributes.active)).toBe(true)
    expect(item0.hasAttribute(StepperItemDataAttributes.completed)).toBe(false)
    expect(item1.getAttribute(StepperItemDataAttributes.status)).toBe('incomplete')

    expect(trigger0.getAttribute('aria-current')).toBe('step')
    expect(trigger1.getAttribute('aria-current')).toBeNull()
    expect(indicator0.getAttribute(StepperIndicatorDataAttributes.status)).toBe('active')
    expect(indicator0.hasAttribute(StepperIndicatorDataAttributes.active)).toBe(true)

    expect(sep0.getAttribute('aria-hidden')).toBe('true')
    expect(sep0.getAttribute(StepperSeparatorDataAttributes.orientation)).toBe('horizontal')
    expect(sep0.hasAttribute(StepperSeparatorDataAttributes.completed)).toBe(false)

    expect(screen.getByText('Account Content')).toBeTruthy()
    expect(screen.queryByText('Profile Content')).toBeNull()
  })

  it('supports uncontrolled number and string values and updates CSS vars and step statuses', () => {
    const onValueChange =
      vi.fn<(value: StepperValue, details: StepperRootChangeEventDetails) => void>()

    render(() => (
      <Stepper.Root data-testid="root" defaultValue="account" onValueChange={onValueChange}>
        <Stepper.List>
          <Stepper.Item value="account" data-testid="item-0">
            <Stepper.Trigger data-testid="trigger-0">
              <Stepper.Indicator data-testid="ind-0">1</Stepper.Indicator>
              <Stepper.Title>Account</Stepper.Title>
            </Stepper.Trigger>
            <Stepper.Separator data-testid="sep-0" />
          </Stepper.Item>
          <Stepper.Item value="profile" data-testid="item-1">
            <Stepper.Trigger data-testid="trigger-1">
              <Stepper.Indicator data-testid="ind-1">2</Stepper.Indicator>
              <Stepper.Title>Profile</Stepper.Title>
            </Stepper.Trigger>
            <Stepper.Separator data-testid="sep-1" />
          </Stepper.Item>
          <Stepper.Item value="review" data-testid="item-2">
            <Stepper.Trigger data-testid="trigger-2">
              <Stepper.Indicator data-testid="ind-2">3</Stepper.Indicator>
              <Stepper.Title>Review</Stepper.Title>
            </Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value="account">Step 1</Stepper.Content>
        <Stepper.Content value="profile">Step 2</Stepper.Content>
        <Stepper.Content value="review">Step 3</Stepper.Content>
      </Stepper.Root>
    ))

    const root = screen.getByTestId('root')
    fireEvent.click(screen.getByTestId('trigger-1'))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]?.[0]).toBe('profile')
    expect(onValueChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.triggerPress)

    expect(root.style.getPropertyValue(StepperRootCssVars.stepperIndex)).toBe('1')
    expect(root.style.getPropertyValue(StepperRootCssVars.stepperProgress)).toBe('0.5')

    expect(screen.getByTestId('item-0').getAttribute(StepperItemDataAttributes.status)).toBe(
      'completed',
    )
    expect(screen.getByTestId('item-0').hasAttribute(StepperItemDataAttributes.completed)).toBe(
      true,
    )
    expect(screen.getByTestId('sep-0').hasAttribute(StepperSeparatorDataAttributes.completed)).toBe(
      true,
    )
    expect(screen.getByTestId('item-1').getAttribute(StepperItemDataAttributes.status)).toBe(
      'active',
    )
    expect(screen.getByTestId('item-2').getAttribute(StepperItemDataAttributes.status)).toBe(
      'incomplete',
    )
    expect(screen.getByText('Step 2')).toBeTruthy()

    fireEvent.click(screen.getByTestId('trigger-2'))
    expect(root.style.getPropertyValue(StepperRootCssVars.stepperIndex)).toBe('2')
    expect(root.style.getPropertyValue(StepperRootCssVars.stepperProgress)).toBe('1')
  })

  it('supports controlled value', () => {
    const [step, setStep] = createSignal<StepperValue>(0)

    render(() => (
      <Stepper.Root
        value={step()}
        onValueChange={(next) => {
          setStep(next)
        }}
      >
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger data-testid="t-1">Step 2</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0}>Content 0</Stepper.Content>
        <Stepper.Content value={1}>Content 1</Stepper.Content>
      </Stepper.Root>
    ))

    expect(screen.getByText('Content 0')).toBeTruthy()
    fireEvent.click(screen.getByTestId('t-1'))
    expect(step()).toBe(1)
    expect(screen.getByText('Content 1')).toBeTruthy()

    setStep(0)
    flush()
    expect(screen.getByText('Content 0')).toBeTruthy()
  })

  it('enforces linear mode by blocking uncompleted future steps while allowing completed or previous steps', () => {
    const [step1Completed, setStep1Completed] = createSignal(false)

    render(() => (
      <Stepper.Root data-testid="root" defaultValue={0} linear>
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1} completed={step1Completed()}>
            <Stepper.Trigger data-testid="t-1">Step 2</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={2}>
            <Stepper.Trigger data-testid="t-2">Step 3</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0}>Panel 0</Stepper.Content>
        <Stepper.Content value={1}>Panel 1</Stepper.Content>
        <Stepper.Content value={2}>Panel 2</Stepper.Content>
        <Stepper.NextTrigger data-testid="next">Next</Stepper.NextTrigger>
      </Stepper.Root>
    ))

    const root = screen.getByTestId('root')
    const t0 = screen.getByTestId('t-0')
    const t1 = screen.getByTestId('t-1')
    const t2 = screen.getByTestId('t-2')

    expect(root.hasAttribute(StepperRootDataAttributes.linear)).toBe(true)
    expect(t0.getAttribute('aria-disabled')).toBeNull()
    expect(t1.getAttribute('aria-disabled')).toBe('true')
    expect(t1.hasAttribute(StepperTriggerDataAttributes.disabled)).toBe(true)
    expect(t2.getAttribute('aria-disabled')).toBe('true')

    // Clicking blocked future step does nothing
    fireEvent.click(t2)
    expect(screen.getByText('Panel 0')).toBeTruthy()

    // Marking step 1 completed unblocks it
    setStep1Completed(true)
    flush()
    expect(t1.getAttribute('aria-disabled')).toBeNull()
    fireEvent.click(t1)
    expect(screen.getByText('Panel 1')).toBeTruthy()

    // Can still jump back to step 0
    fireEvent.click(t0)
    expect(screen.getByText('Panel 0')).toBeTruthy()

    // NextTrigger advances sequentially
    fireEvent.click(screen.getByTestId('next'))
    expect(screen.getByText('Panel 1')).toBeTruthy()
  })

  it('supports completed and invalid overrides on Stepper.Item', () => {
    render(() => (
      <Stepper.Root defaultValue={1}>
        <Stepper.List>
          <Stepper.Item value={0} completed={false} invalid data-testid="item-0">
            <Stepper.Trigger data-testid="t-0">
              <Stepper.Indicator data-testid="ind-0">1</Stepper.Indicator>
            </Stepper.Trigger>
            <Stepper.Separator data-testid="sep-0" />
          </Stepper.Item>
          <Stepper.Item value={1} data-testid="item-1">
            <Stepper.Trigger data-testid="t-1">
              <Stepper.Indicator data-testid="ind-1">2</Stepper.Indicator>
            </Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={2} completed data-testid="item-2">
            <Stepper.Trigger data-testid="t-2">
              <Stepper.Indicator data-testid="ind-2">3</Stepper.Indicator>
            </Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
      </Stepper.Root>
    ))

    const item0 = screen.getByTestId('item-0')
    const t0 = screen.getByTestId('t-0')
    const ind0 = screen.getByTestId('ind-0')
    const sep0 = screen.getByTestId('sep-0')
    const item2 = screen.getByTestId('item-2')

    expect(item0.getAttribute(StepperItemDataAttributes.status)).toBe('incomplete')
    expect(item0.hasAttribute(StepperItemDataAttributes.completed)).toBe(false)
    expect(item0.hasAttribute(StepperItemDataAttributes.invalid)).toBe(true)
    expect(t0.getAttribute('aria-invalid')).toBe('true')
    expect(ind0.hasAttribute(StepperIndicatorDataAttributes.invalid)).toBe(true)
    expect(sep0.hasAttribute(StepperSeparatorDataAttributes.completed)).toBe(false)

    expect(item2.getAttribute(StepperItemDataAttributes.status)).toBe('completed')
    expect(item2.hasAttribute(StepperItemDataAttributes.completed)).toBe(true)
  })

  it('blocks step transitions when eventDetails.cancel() is called in onValueChange', () => {
    let allowAdvance = false
    const onValueChange = vi.fn<
      (value: StepperValue, details: StepperRootChangeEventDetails) => void
    >((_value, details) => {
      if (!allowAdvance) {
        details.cancel()
      }
    })

    render(() => (
      <Stepper.Root defaultValue={0} onValueChange={onValueChange}>
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger data-testid="t-1">Step 2</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
        <Stepper.Content value={0}>Panel 0</Stepper.Content>
        <Stepper.Content value={1}>Panel 1</Stepper.Content>
      </Stepper.Root>
    ))

    fireEvent.click(screen.getByTestId('t-1'))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Panel 0')).toBeTruthy()
    expect(screen.queryByText('Panel 1')).toBeNull()

    allowAdvance = true
    fireEvent.click(screen.getByTestId('t-1'))
    expect(onValueChange).toHaveBeenCalledTimes(2)
    expect(screen.getByText('Panel 1')).toBeTruthy()
  })

  it('skips internal trigger click handler when user calls event.preventBaseUIHandler()', () => {
    const onValueChange =
      vi.fn<(value: StepperValue, details: StepperRootChangeEventDetails) => void>()

    render(() => (
      <Stepper.Root defaultValue={0} onValueChange={onValueChange}>
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger data-testid="t-0">Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger
              data-testid="t-1"
              onClick={(event) => {
                event.preventBaseUIHandler()
              }}
            >
              Step 2
            </Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
      </Stepper.Root>
    ))

    fireEvent.click(screen.getByTestId('t-1'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports reactive render, functional class/style, and ref composition', () => {
    const [orientation, setOrientation] = createSignal<'horizontal' | 'vertical'>('horizontal')
    let customRef: HTMLElement | undefined

    render(() => (
      <Stepper.Root
        orientation={orientation()}
        class={(state) => `stepper-${state.orientation}`}
        style={(state) => ({ 'margin-top': state.orientation === 'vertical' ? '12px' : '4px' })}
        render={(props, state) => (
          <section {...props} data-testid="custom-root" data-count={state.count} />
        )}
        ref={(el) => {
          customRef = el
        }}
      >
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger>One</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Item value={1}>
            <Stepper.Trigger>Two</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
      </Stepper.Root>
    ))

    const root = screen.getByTestId('custom-root')
    expect(root.tagName).toBe('SECTION')
    expect(customRef).toBe(root)
    expect(root.className).toBe('stepper-horizontal')
    expect(root.style.marginTop).toBe('4px')
    expect(root.getAttribute('data-count')).toBe('2')

    setOrientation('vertical')
    flush()
    expect(root.className).toBe('stepper-vertical')
    expect(root.style.marginTop).toBe('12px')
  })

  it('supports standalone Stepper.Separator with explicit completed prop', () => {
    render(() => (
      <Stepper.Root defaultValue={0} orientation="vertical">
        <Stepper.List>
          <Stepper.Item value={0}>
            <Stepper.Trigger>Step 1</Stepper.Trigger>
          </Stepper.Item>
          <Stepper.Separator data-testid="standalone-sep" completed />
          <Stepper.Item value={1}>
            <Stepper.Trigger>Step 2</Stepper.Trigger>
          </Stepper.Item>
        </Stepper.List>
      </Stepper.Root>
    ))

    const sep = screen.getByTestId('standalone-sep')
    expect(sep.getAttribute('aria-hidden')).toBe('true')
    expect(sep.hasAttribute(StepperSeparatorDataAttributes.completed)).toBe(true)
    expect(sep.getAttribute(StepperSeparatorDataAttributes.orientation)).toBe('vertical')
  })
})
