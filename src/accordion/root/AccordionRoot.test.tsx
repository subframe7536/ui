import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { REASONS } from '../../internals/reasons'
import {
  Accordion,
  AccordionPanelCssVars,
  AccordionPanelDataAttributes,
  AccordionRootDataAttributes,
  AccordionTriggerDataAttributes,
} from '../index'

const PANEL_1 = 'Panel contents 1'
const PANEL_2 = 'Panel contents 2'
const PANEL_3 = 'Panel contents 3'

describe('<Accordion.Root />', () => {
  it('renders ARIA attributes linking triggers and panels', () => {
    render(() => (
      <Accordion.Root defaultValue={['a']}>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger id="custom-trigger">Trigger 1</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel id="custom-panel">{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Trigger 1' })
    const panel = screen.getByText(PANEL_1)

    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe('custom-panel')
    expect(trigger.hasAttribute(AccordionTriggerDataAttributes.panelOpen)).toBe(true)
    expect(panel.getAttribute('role')).toBe('region')
    expect(panel.getAttribute('aria-labelledby')).toBe('custom-trigger')
    expect(panel.style.getPropertyValue(AccordionPanelCssVars.accordionPanelHeight)).toMatch(
      /^(auto|\d+px)$/,
    )
    expect(panel.style.getPropertyValue(AccordionPanelCssVars.accordionPanelWidth)).toMatch(
      /^(auto|\d+px)$/,
    )
  })

  it('allows only one open item at a time when multiple is false (default)', () => {
    render(() => (
      <Accordion.Root defaultValue={['a']}>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Item A</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger>Item B</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_2}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    expect(screen.getByText(PANEL_1)).not.toBeNull()
    expect(screen.queryByText(PANEL_2)).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Item B' }))

    expect(screen.queryByText(PANEL_1)).toBeNull()
    expect(screen.getByText(PANEL_2)).not.toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Item B' }))

    expect(screen.queryByText(PANEL_2)).toBeNull()
  })

  it('allows multiple open items when multiple is true', () => {
    render(() => (
      <Accordion.Root multiple defaultValue={['a']}>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Item A</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger>Item B</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_2}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Item B' }))

    expect(screen.getByText(PANEL_1)).not.toBeNull()
    expect(screen.getByText(PANEL_2)).not.toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Item A' }))

    expect(screen.queryByText(PANEL_1)).toBeNull()
    expect(screen.getByText(PANEL_2)).not.toBeNull()
  })

  it('supports controlled value, onValueChange, and cancelable eventDetails', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const [val, setVal] = createSignal<Array<string>>([])

    render(() => (
      <Accordion.Root
        value={val()}
        onValueChange={(nextValue, details) => {
          onValueChange(nextValue, details)
          if (nextValue.includes('b')) {
            details.cancel()
            return
          }
          setVal(nextValue)
        }}
      >
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Item A</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger>Item B</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_2}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Item A' }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]?.[0]).toEqual(['a'])
    expect(onValueChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.triggerPress)
    expect(screen.getByText(PANEL_1)).not.toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Item B' }))
    expect(onValueChange).toHaveBeenCalledTimes(2)
    expect(screen.getByText(PANEL_1)).not.toBeNull()
    expect(screen.queryByText(PANEL_2)).toBeNull()
  })

  it('supports vertical keyboard navigation with ArrowUp, ArrowDown, Home, End, and loopFocus', () => {
    render(() => (
      <Accordion.Root>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 1</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b" disabled>
          <Accordion.Header>
            <Accordion.Trigger>Trigger 2</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_2}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="c">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 3</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_3}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const t1 = screen.getByRole('button', { name: 'Trigger 1' })
    const t3 = screen.getByRole('button', { name: 'Trigger 3' })

    t1.focus()
    expect(document.activeElement).toBe(t1)

    // Skips disabled Trigger 2
    fireEvent.keyDown(t1, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(t3)

    // Loops back to Trigger 1
    fireEvent.keyDown(t3, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(t1)

    // Loops backward to Trigger 3
    fireEvent.keyDown(t1, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(t3)

    fireEvent.keyDown(t3, { key: 'Home' })
    expect(document.activeElement).toBe(t1)

    fireEvent.keyDown(t1, { key: 'End' })
    expect(document.activeElement).toBe(t3)
  })

  it('respects loopFocus={false}', () => {
    render(() => (
      <Accordion.Root loopFocus={false}>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 1</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 2</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_2}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const t1 = screen.getByRole('button', { name: 'Trigger 1' })
    const t2 = screen.getByRole('button', { name: 'Trigger 2' })

    t2.focus()
    fireEvent.keyDown(t2, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(t2)

    t1.focus()
    fireEvent.keyDown(t1, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(t1)
  })

  it('supports horizontal orientation with RTL DirectionProvider', () => {
    render(() => (
      <DirectionProvider direction="rtl">
        <Accordion.Root orientation="horizontal" data-testid="root">
          <Accordion.Item value="a">
            <Accordion.Header>
              <Accordion.Trigger>Trigger 1</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>{PANEL_1}</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Header>
              <Accordion.Trigger>Trigger 2</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>{PANEL_2}</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </DirectionProvider>
    ))

    const root = screen.getByTestId('root')
    expect(root.getAttribute(AccordionRootDataAttributes.orientation)).toBe('horizontal')

    const t1 = screen.getByRole('button', { name: 'Trigger 1' })
    const t2 = screen.getByRole('button', { name: 'Trigger 2' })

    t1.focus()
    // In RTL, ArrowLeft advances forward to Trigger 2
    fireEvent.keyDown(t1, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(t2)

    // In RTL, ArrowRight moves backward to Trigger 1
    fireEvent.keyDown(t2, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(t1)
  })

  it('propagates keepMounted and hiddenUntilFound from root to panels', () => {
    render(() => (
      <Accordion.Root hiddenUntilFound>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 1</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const panel = screen.getByText(PANEL_1)
    expect(panel.getAttribute('hidden')).toBe('until-found')
    expect(panel.hasAttribute(AccordionPanelDataAttributes.closed)).toBe(true)

    fireEvent(panel, new Event('beforematch', { bubbles: true, cancelable: false }))

    expect(panel.hasAttribute('hidden')).toBe(false)
    expect(panel.hasAttribute(AccordionPanelDataAttributes.open)).toBe(true)
  })

  it('disables all items when root is disabled', () => {
    render(() => (
      <Accordion.Root disabled data-testid="root">
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Trigger 1</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>{PANEL_1}</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    ))

    const root = screen.getByTestId('root')
    const trigger = screen.getByRole('button', { name: 'Trigger 1' }) as HTMLButtonElement

    expect(root.hasAttribute(AccordionRootDataAttributes.disabled)).toBe(true)
    expect(trigger.disabled).toBe(true)

    fireEvent.click(trigger)
    expect(screen.queryByText(PANEL_1)).toBeNull()
  })
})
