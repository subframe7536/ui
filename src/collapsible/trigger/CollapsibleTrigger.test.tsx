import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { Collapsible, CollapsibleTriggerDataAttributes } from '../index'

describe('<Collapsible.Trigger />', () => {
  it('sets aria-expanded, aria-controls, and data-panel-open reactively', () => {
    render(() => (
      <Collapsible.Root>
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel id="my-panel">Content</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })

    expect(trigger.getAttribute('type')).toBe('button')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.getAttribute('aria-controls')).toBeNull()
    expect(trigger.hasAttribute(CollapsibleTriggerDataAttributes.panelOpen)).toBe(false)

    fireEvent.click(trigger)

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe('my-panel')
    expect(trigger.hasAttribute(CollapsibleTriggerDataAttributes.panelOpen)).toBe(true)
  })

  it('supports trigger-level disabled prop independently of root', () => {
    render(() => (
      <Collapsible.Root>
        <Collapsible.Trigger disabled>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>Content</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' }) as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
    expect(trigger.hasAttribute(CollapsibleTriggerDataAttributes.disabled)).toBe(true)

    fireEvent.click(trigger)
    expect(screen.queryByText('Content')).toBeNull()
  })

  it('supports non-native button via render and nativeButton={false}', () => {
    render(() => (
      <Collapsible.Root>
        <Collapsible.Trigger render="span" nativeButton={false}>
          Custom Toggle
        </Collapsible.Trigger>
        <Collapsible.Panel>Content</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Custom Toggle' })
    expect(trigger.tagName).toBe('SPAN')
    expect(trigger.getAttribute('tabindex')).toBe('0')

    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(screen.getByText('Content')).not.toBeNull()
  })

  it('throws when rendered outside Collapsible.Root', () => {
    expect(() => render(() => <Collapsible.Trigger>Orphan</Collapsible.Trigger>)).toThrow(
      /useCollapsibleRootContext must be used/,
    )
  })
})
