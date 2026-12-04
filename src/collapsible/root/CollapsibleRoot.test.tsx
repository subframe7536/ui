import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Collapsible, CollapsibleRootDataAttributes } from '../index'

const PANEL_CONTENT = 'This is panel content'

describe('<Collapsible.Root />', () => {
  it('renders closed by default and toggles open/closed when trigger is clicked', () => {
    render(() => (
      <Collapsible.Root data-testid="root">
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const root = screen.getByTestId('root')
    const trigger = screen.getByRole('button', { name: 'Toggle' })

    expect(root.hasAttribute(CollapsibleRootDataAttributes.closed)).toBe(true)
    expect(root.hasAttribute(CollapsibleRootDataAttributes.open)).toBe(false)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByText(PANEL_CONTENT)).toBeNull()

    fireEvent.click(trigger)

    expect(root.hasAttribute(CollapsibleRootDataAttributes.open)).toBe(true)
    expect(root.hasAttribute(CollapsibleRootDataAttributes.closed)).toBe(false)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText(PANEL_CONTENT)).not.toBeNull()

    fireEvent.click(trigger)

    expect(root.hasAttribute(CollapsibleRootDataAttributes.closed)).toBe(true)
    expect(root.hasAttribute(CollapsibleRootDataAttributes.open)).toBe(false)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByText(PANEL_CONTENT)).toBeNull()
  })

  it('supports defaultOpen', () => {
    render(() => (
      <Collapsible.Root defaultOpen data-testid="root">
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const root = screen.getByTestId('root')
    expect(root.hasAttribute(CollapsibleRootDataAttributes.open)).toBe(true)
    expect(screen.getByText(PANEL_CONTENT)).not.toBeNull()
  })

  it('supports controlled open and calls onOpenChange with trigger-press reason', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()
    const [open, setOpen] = createSignal(false)

    render(() => (
      <Collapsible.Root
        open={open()}
        onOpenChange={(nextOpen, details) => {
          onOpenChange(nextOpen, details)
          setOpen(nextOpen)
        }}
      >
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    expect(screen.queryByText(PANEL_CONTENT)).toBeNull()

    fireEvent.click(trigger)

    expect(onOpenChange).toHaveBeenCalledTimes(1)
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
    expect(onOpenChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.triggerPress)
    expect(onOpenChange.mock.calls[0]?.[1]?.trigger).toBe(trigger)
    expect(screen.getByText(PANEL_CONTENT)).not.toBeNull()
  })

  it('respects eventDetails.cancel() in onOpenChange', () => {
    render(() => (
      <Collapsible.Root
        onOpenChange={(_nextOpen, details) => {
          details.cancel()
        }}
      >
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Toggle' })
    fireEvent.click(trigger)

    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByText(PANEL_CONTENT)).toBeNull()
  })

  it('ignores interaction when disabled', () => {
    const onOpenChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Collapsible.Root disabled onOpenChange={onOpenChange} data-testid="root">
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const root = screen.getByTestId('root')
    const trigger = screen.getByRole('button', { name: 'Toggle' })

    expect(root.hasAttribute(CollapsibleRootDataAttributes.disabled)).toBe(true)
    expect((trigger as HTMLButtonElement).disabled).toBe(true)

    fireEvent.click(trigger)

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.queryByText(PANEL_CONTENT)).toBeNull()
  })

  it('supports reactive render prop and function class/style', () => {
    render(() => (
      <Collapsible.Root
        class={(state) => (state.open ? 'root-open' : 'root-closed')}
        render={(props, state) => (
          <section {...props} data-testid="custom-root" data-state-open={String(state.open)} />
        )}
      >
        <Collapsible.Trigger>Toggle</Collapsible.Trigger>
        <Collapsible.Panel>{PANEL_CONTENT}</Collapsible.Panel>
      </Collapsible.Root>
    ))

    const root = screen.getByTestId('custom-root')
    expect(root.tagName).toBe('SECTION')
    expect(root.classList.contains('root-closed')).toBe(true)
    expect(root.getAttribute('data-state-open')).toBe('false')

    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }))

    expect(root.classList.contains('root-open')).toBe(true)
    expect(root.getAttribute('data-state-open')).toBe('true')
  })
})
