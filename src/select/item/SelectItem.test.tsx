import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Select } from '../index'

describe('select.Item', () => {
  it('supports pointer hover highlight and ItemIndicator keepMounted', () => {
    render(() => (
      <Select.Root defaultValue="a">
        <Select.Trigger>
          <Select.Value>{(value) => `Selected: ${String(value)}`}</Select.Value>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
                <Select.ItemIndicator keepMounted data-testid="ind-a" />
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
                <Select.ItemIndicator keepMounted data-testid="ind-b" />
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const trigger = screen.getByRole('combobox')
    expect(trigger.textContent).toContain('Selected: a')

    fireEvent.click(trigger)
    expect(screen.getByTestId('ind-a').hasAttribute('data-selected')).toBe(true)
    expect(screen.getByTestId('ind-b').hasAttribute('data-selected')).toBe(false)

    const beta = screen.getByRole('option', { name: 'Beta' })
    fireEvent.pointerMove(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.pointerLeave(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(false)
  })

  it('selects the item, calls onClick exactly once, and closes popup in single mode', () => {
    const onClick = vi.fn<(...args: Array<any>) => any>()
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Select.Root defaultOpen defaultValue="a" onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b" onClick={onClick}>
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })

    expect(alpha.hasAttribute('data-selected')).toBe(true)
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
    expect(document.activeElement).toBe(alpha)

    fireEvent.click(beta)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0]?.[0]).toBe('b')
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('inherits disabled state from root and does not select disabled items on click or Enter', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Select.Root defaultOpen disabled onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const alpha = screen.getByRole('option', { name: 'Alpha' })
    expect(alpha.getAttribute('aria-disabled')).toBe('true')
    expect(alpha.hasAttribute('data-disabled')).toBe(true)

    fireEvent.click(alpha)
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'Enter' })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('highlights tapped item on touch and ignores touch pointerLeave and pointerMove', () => {
    render(() => (
      <Select.Root defaultOpen defaultValue={['a']} multiple>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)

    // Touch move (e.g., scrolling) should not hijack highlight.
    const touchMove = new Event('pointermove', { bubbles: true })
    Object.defineProperty(touchMove, 'pointerType', { value: 'touch' })
    fireEvent(beta, touchMove)
    expect(alpha.hasAttribute('data-highlighted')).toBe(true)
    expect(beta.hasAttribute('data-highlighted')).toBe(false)

    // Tapping Beta moves highlight to Beta and touch pointerleave does not clear it.
    const touchDown = new Event('pointerdown', { bubbles: true })
    Object.defineProperty(touchDown, 'pointerType', { value: 'touch' })
    fireEvent(beta, touchDown)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)
    expect(alpha.hasAttribute('data-highlighted')).toBe(false)

    const touchLeave = new Event('pointerleave', { bubbles: true })
    Object.defineProperty(touchLeave, 'pointerType', { value: 'touch' })
    fireEvent(beta, touchLeave)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    fireEvent.click(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)
  })

  it('highlights focused item and preserves highlight when moving between items', () => {
    render(() => (
      <Select.Root defaultOpen defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b">
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const alpha = screen.getByRole('option', { name: 'Alpha' })
    const beta = screen.getByRole('option', { name: 'Beta' })

    fireEvent.focus(beta)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)

    const leaveToAlpha = new MouseEvent('pointerleave', { bubbles: true, relatedTarget: alpha })
    fireEvent(beta, leaveToAlpha)
    expect(beta.hasAttribute('data-highlighted')).toBe(true)
  })

  it('respects highlightItemOnHover={false}, disabled, and preventBaseUIHandler()', () => {
    render(() => (
      <Select.Root defaultOpen highlightItemOnHover={false} defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="a">
                <Select.ItemText>Alpha</Select.ItemText>
              </Select.Item>
              <Select.Item value="b" disabled>
                <Select.ItemText>Beta</Select.ItemText>
              </Select.Item>
              <Select.Item
                value="c"
                onClick={(event) => {
                  event.preventBaseUIHandler()
                }}
              >
                <Select.ItemText>Gamma</Select.ItemText>
              </Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const beta = screen.getByRole('option', { name: 'Beta' })
    const gamma = screen.getByRole('option', { name: 'Gamma' })

    fireEvent.pointerMove(gamma)
    expect(gamma.hasAttribute('data-highlighted')).toBe(false)

    fireEvent.click(beta)
    expect(screen.getByRole('listbox')).toBeTruthy()

    fireEvent.click(gamma)
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe('true')
  })
})
