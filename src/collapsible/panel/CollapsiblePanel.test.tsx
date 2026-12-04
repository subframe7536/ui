import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Collapsible, CollapsiblePanelCssVars, CollapsiblePanelDataAttributes } from '../index'

const PANEL_CONTENT = 'Collapsible body'

describe('<Collapsible.Panel />', () => {
  it('stays mounted with hidden attribute when keepMounted is true', () => {
    render(() => (
      <Collapsible.Root>
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel keepMounted>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    const panel = screen.getByText(PANEL_CONTENT)

    expect(panel.hasAttribute('hidden')).toBe(true)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.closed)).toBe(true)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.open)).toBe(false)

    fireEvent.click(trigger)

    expect(panel.hasAttribute('hidden')).toBe(false)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.open)).toBe(true)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.closed)).toBe(false)

    fireEvent.click(trigger)

    expect(panel.hasAttribute('hidden')).toBe(true)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.closed)).toBe(true)
  })

  it('uses hidden="until-found" and opens on beforematch when hiddenUntilFound is true', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Collapsible.Root onOpenChange={onOpenChange}>
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel hiddenUntilFound>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const panel = screen.getByText(PANEL_CONTENT)
    expect(panel.getAttribute('hidden')).toBe('until-found')

    fireEvent(panel, new Event('beforematch', { bubbles: true, cancelable: false }))

    expect(onOpenChange).toHaveBeenCalledTimes(1)
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
    expect(onOpenChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.none)
    expect(panel.hasAttribute('hidden')).toBe(false)
    expect(panel.hasAttribute(CollapsiblePanelDataAttributes.open)).toBe(true)
  })

  it('sets --collapsible-panel-height and --collapsible-panel-width CSS variables and merges user style', () => {
    render(() => (
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel style={{ color: 'red' }}>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const panel = screen.getByText(PANEL_CONTENT)
    expect(panel.style.getPropertyValue(CollapsiblePanelCssVars.collapsiblePanelHeight)).toMatch(
      /^(auto|\d+px)$/,
    )
    expect(panel.style.getPropertyValue(CollapsiblePanelCssVars.collapsiblePanelWidth)).toMatch(
      /^(auto|\d+px)$/,
    )
    expect(panel.style.color).toBe('red')
  })

  it('throws when rendered outside Collapsible.Root', () => {
    expect(() => render(() => <Collapsible.Panel>Orphan</Collapsible.Panel>)).toThrow(
      /useCollapsibleRootContext must be used/,
    )
  })
})
