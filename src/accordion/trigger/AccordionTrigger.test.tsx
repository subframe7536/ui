import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Accordion, AccordionTriggerDataAttributes } from '../index'

describe('<Accordion.Trigger />', () => {
  it('renders a native button with ARIA attributes and forwards ref', () => {
    let capturedRef: HTMLButtonElement | undefined

    render(() => (
      <Accordion.Root>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger
              ref={(el) => {
                capturedRef = el
              }}
            >
              Trigger
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel id="panel-a">Panel</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Trigger' })
    expect(trigger.tagName).toBe('BUTTON')
    expect(capturedRef).toBe(trigger)
    expect(trigger.getAttribute('type')).toBe('button')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.hasAttribute('aria-controls')).toBe(false)
    expect(trigger.hasAttribute(AccordionTriggerDataAttributes.panelOpen)).toBe(false)

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe('panel-a')
    expect(trigger.hasAttribute(AccordionTriggerDataAttributes.panelOpen)).toBe(true)
    expect(trigger.hasAttribute('data-open')).toBe(false)
  })

  it('renders disabled attribute when item is disabled and data-disabled when only trigger is disabled', () => {
    render(() => (
      <Accordion.Root>
        <Accordion.Item disabled>
          <Accordion.Header>
            <Accordion.Trigger>Item Disabled</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Panel 1</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Header>
            <Accordion.Trigger disabled>Trigger Disabled</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Panel 2</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const itemDisabled = screen.getByRole('button', { name: 'Item Disabled' }) as HTMLButtonElement
    expect(itemDisabled.disabled).toBe(true)
    expect(itemDisabled.hasAttribute('aria-disabled')).toBe(false)
    expect(itemDisabled.hasAttribute(AccordionTriggerDataAttributes.disabled)).toBe(true)

    const triggerDisabled = screen.getByRole('button', {
      name: 'Trigger Disabled',
    }) as HTMLButtonElement
    expect(triggerDisabled.disabled).toBe(true)
    expect(triggerDisabled.hasAttribute(AccordionTriggerDataAttributes.disabled)).toBe(true)
  })

  it('supports non-native triggers with role="button", tabindex, and aria-disabled when disabled', () => {
    render(() => (
      <Accordion.Root>
        <Accordion.Item>
          <Accordion.Header>
            <Accordion.Trigger nativeButton={false} render="span">
              Enabled Non-Native
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Panel 1</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item disabled>
          <Accordion.Header>
            <Accordion.Trigger nativeButton={false} render="span">
              Disabled Non-Native
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Panel 2</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const enabled = screen.getByRole('button', { name: 'Enabled Non-Native' })
    expect(enabled.tagName).toBe('SPAN')
    expect(enabled.getAttribute('tabindex')).toBe('0')
    expect(enabled.hasAttribute('disabled')).toBe(false)
    expect(enabled.hasAttribute('aria-disabled')).toBe(false)

    const disabled = screen.getByRole('button', { name: 'Disabled Non-Native' })
    expect(disabled.tagName).toBe('SPAN')
    expect(disabled.getAttribute('aria-disabled')).toBe('true')
    expect(disabled.hasAttribute('tabindex')).toBe(false)
    expect(disabled.hasAttribute('disabled')).toBe(false)
  })

  it('renders data-index on every trigger and does not render data-value', () => {
    render(() => (
      <Accordion.Root value={['a', 'b']} multiple>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>first</Accordion.Trigger>
          </Accordion.Header>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger>second</Accordion.Trigger>
          </Accordion.Header>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const triggers = screen.getAllByRole('button')
    expect(triggers[0]!.getAttribute(AccordionTriggerDataAttributes.index)).toBe('0')
    expect(triggers[1]!.getAttribute(AccordionTriggerDataAttributes.index)).toBe('1')
    expect(triggers[0]!.hasAttribute('data-value')).toBe(false)
    expect(triggers[1]!.hasAttribute('data-value')).toBe(false)
  })

  it('supports custom id linking to panel and function render prop with reactive state', () => {
    render(() => (
      <Accordion.Root defaultValue={['one']}>
        <Accordion.Item value="one">
          <Accordion.Header>
            <Accordion.Trigger
              id="custom-trigger"
              class={(state) => (state.open ? 'trig-open' : 'trig-closed')}
              style={(state) => ({ 'font-weight': state.open ? '700' : '400' })}
              render={(props, state) => <button {...props} data-state-open={String(state.open)} />}
            >
              Trigger
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Panel</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Trigger' })
    expect(trigger.getAttribute('id')).toBe('custom-trigger')
    expect(screen.getByText('Panel').getAttribute('aria-labelledby')).toBe('custom-trigger')
    expect(trigger.className).toBe('trig-open')
    expect(trigger.style.fontWeight).toBe('700')
    expect(trigger.getAttribute('data-state-open')).toBe('true')

    fireEvent.click(trigger)
    expect(trigger.className).toBe('trig-closed')
    expect(trigger.style.fontWeight).toBe('400')
    expect(trigger.getAttribute('data-state-open')).toBe('false')
  })

  it('throws when rendered outside Accordion.Root', () => {
    expect(() => render(() => <Accordion.Trigger>Orphan</Accordion.Trigger>)).toThrow(
      /useAccordionRootContext must be used/,
    )
  })
})
