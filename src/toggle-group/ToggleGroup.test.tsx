import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../direction-provider'
import { REASONS } from '../internals/reasons'
import { Toggle } from '../toggle'

import { ToggleGroup, ToggleGroupDataAttributes } from './index'

describe('<ToggleGroup />', () => {
  it('renders role="group", default data attributes, no aria-orientation, and forwards ref', () => {
    let capturedRef: HTMLDivElement | undefined

    render(() => (
      <ToggleGroup
        aria-label="Alignment"
        ref={(el) => {
          capturedRef = el
        }}
      >
        <Toggle value="left">Left</Toggle>
        <Toggle value="right">Right</Toggle>
      </ToggleGroup>
    ))

    const group = screen.getByRole('group', { name: 'Alignment' })
    expect(group.tagName).toBe('DIV')
    expect(group.getAttribute(ToggleGroupDataAttributes.orientation)).toBe('horizontal')
    expect(group.hasAttribute('aria-orientation')).toBe(false)
    expect(group.hasAttribute(ToggleGroupDataAttributes.disabled)).toBe(false)
    expect(group.hasAttribute(ToggleGroupDataAttributes.multiple)).toBe(false)
    expect(capturedRef).toBe(group)
  })

  describe('selection state', () => {
    it('supports uncontrolled single selection, defaultValue, and unpressing', () => {
      render(() => (
        <ToggleGroup defaultValue={['two']}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const [button1, button2] = screen.getAllByRole('button')
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
      expect(button2?.getAttribute('aria-pressed')).toBe('true')

      fireEvent.click(button1!)
      flush()
      expect(button1?.getAttribute('aria-pressed')).toBe('true')
      expect(button2?.getAttribute('aria-pressed')).toBe('false')

      fireEvent.click(button1!)
      flush()
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
      expect(button2?.getAttribute('aria-pressed')).toBe('false')
    })

    it('supports controlled value updates', () => {
      const [value, setValue] = createSignal<Array<string>>(['two'])

      render(() => (
        <ToggleGroup value={value()} onValueChange={(next) => setValue(next)}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const [button1, button2] = screen.getAllByRole('button')
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
      expect(button2?.getAttribute('aria-pressed')).toBe('true')

      fireEvent.click(button1!)
      flush()
      expect(value()).toEqual(['one'])
      expect(button1?.getAttribute('aria-pressed')).toBe('true')
      expect(button2?.getAttribute('aria-pressed')).toBe('false')
    })

    it('supports multiple selection and reactive multiple transitions', () => {
      const [multiple, setMultiple] = createSignal(true)

      render(() => (
        <ToggleGroup multiple={multiple()} defaultValue={['one']}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const group = screen.getByRole('group')
      const [button1, button2] = screen.getAllByRole('button')
      expect(group.hasAttribute(ToggleGroupDataAttributes.multiple)).toBe(true)

      fireEvent.click(button2!)
      flush()
      expect(button1?.getAttribute('aria-pressed')).toBe('true')
      expect(button2?.getAttribute('aria-pressed')).toBe('true')

      fireEvent.click(button1!)
      flush()
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
      expect(button2?.getAttribute('aria-pressed')).toBe('true')

      setMultiple(false)
      flush()
      expect(group.hasAttribute(ToggleGroupDataAttributes.multiple)).toBe(false)

      fireEvent.click(button1!)
      flush()
      expect(button1?.getAttribute('aria-pressed')).toBe('true')
      expect(button2?.getAttribute('aria-pressed')).toBe('false')
    })

    it('handles Toggles without explicit value prop', () => {
      render(() => (
        <ToggleGroup multiple>
          <Toggle>First</Toggle>
          <Toggle value="">Second</Toggle>
        </ToggleGroup>
      ))

      const [button1, button2] = screen.getAllByRole('button')
      fireEvent.click(button1!)
      fireEvent.click(button2!)
      flush()

      expect(button1?.getAttribute('aria-pressed')).toBe('true')
      expect(button2?.getAttribute('aria-pressed')).toBe('true')
    })
  })

  describe('prop: onValueChange', () => {
    it('fires with next group value and cancelable eventDetails', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>(
        (_next: Array<string>, details: ToggleGroup.ChangeEventDetails) => {
          details.cancel()
        },
      )

      render(() => (
        <ToggleGroup onValueChange={onValueChange}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const [button1] = screen.getAllByRole('button')
      fireEvent.click(button1!)
      flush()

      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0]?.[0]).toEqual(['one'])
      expect(onValueChange.mock.calls[0]?.[1]).toMatchObject({
        reason: REASONS.none,
        isCanceled: true,
      })
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
    })
  })

  describe('prop: disabled', () => {
    it('disables the whole group and prevents changes', () => {
      const onValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <ToggleGroup disabled onValueChange={onValueChange}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const group = screen.getByRole('group')
      const [button1, button2] = screen.getAllByRole('button')

      expect(group.hasAttribute(ToggleGroupDataAttributes.disabled)).toBe(true)
      expect(button1?.hasAttribute('disabled')).toBe(true)
      expect(button2?.hasAttribute('disabled')).toBe(true)

      fireEvent.click(button1!)
      flush()
      expect(onValueChange).not.toHaveBeenCalled()
      expect(button1?.getAttribute('aria-pressed')).toBe('false')
    })
  })

  describe('keyboard roving focus', () => {
    it('moves focus with horizontal LTR arrow keys, Home/End, and loops by default', () => {
      render(() => (
        <ToggleGroup>
          <Toggle value="one">One</Toggle>
          <Toggle value="two" disabled>
            Two
          </Toggle>
          <Toggle value="three">Three</Toggle>
          <Toggle value="four">Four</Toggle>
        </ToggleGroup>
      ))

      const [button1, , button3, button4] = screen.getAllByRole('button')
      expect(button1?.getAttribute('tabindex')).toBe('0')
      expect(button3?.getAttribute('tabindex')).toBe('-1')
      expect(button4?.getAttribute('tabindex')).toBe('-1')

      button1!.focus()
      fireEvent.keyDown(button1!, { key: 'ArrowRight' })
      expect(document.activeElement).toBe(button3)
      expect(button3?.getAttribute('tabindex')).toBe('0')
      expect(button1?.getAttribute('tabindex')).toBe('-1')

      fireEvent.keyDown(button3!, { key: 'ArrowDown' })
      expect(document.activeElement).toBe(button3)

      fireEvent.keyDown(button3!, { key: 'End' })
      expect(document.activeElement).toBe(button4)

      fireEvent.keyDown(button4!, { key: 'ArrowRight' })
      expect(document.activeElement).toBe(button1)

      fireEvent.keyDown(button1!, { key: 'ArrowLeft' })
      expect(document.activeElement).toBe(button4)

      fireEvent.keyDown(button4!, { key: 'Home' })
      expect(document.activeElement).toBe(button1)
    })

    it('mirrors horizontal arrow keys in RTL via DirectionProvider', () => {
      render(() => (
        <DirectionProvider direction="rtl">
          <ToggleGroup>
            <Toggle value="one">One</Toggle>
            <Toggle value="two">Two</Toggle>
            <Toggle value="three">Three</Toggle>
          </ToggleGroup>
        </DirectionProvider>
      ))

      const [button1, button2, button3] = screen.getAllByRole('button')
      button1!.focus()

      fireEvent.keyDown(button1!, { key: 'ArrowLeft' })
      expect(document.activeElement).toBe(button2)

      fireEvent.keyDown(button2!, { key: 'ArrowRight' })
      expect(document.activeElement).toBe(button1)

      fireEvent.keyDown(button1!, { key: 'ArrowRight' })
      expect(document.activeElement).toBe(button3)
    })

    it('respects orientation="vertical" and loopFocus={false}', () => {
      render(() => (
        <ToggleGroup orientation="vertical" loopFocus={false}>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
        </ToggleGroup>
      ))

      const group = screen.getByRole('group')
      const [button1, button2] = screen.getAllByRole('button')
      expect(group.getAttribute(ToggleGroupDataAttributes.orientation)).toBe('vertical')

      button1!.focus()
      fireEvent.keyDown(button1!, { key: 'ArrowRight' })
      expect(document.activeElement).toBe(button1)

      fireEvent.keyDown(button1!, { key: 'ArrowUp' })
      expect(document.activeElement).toBe(button1)

      fireEvent.keyDown(button1!, { key: 'ArrowDown' })
      expect(document.activeElement).toBe(button2)

      fireEvent.keyDown(button2!, { key: 'ArrowDown' })
      expect(document.activeElement).toBe(button2)
    })
  })

  describe('prop: render, class, style', () => {
    it('passes reactive state to functional class, style, and render', () => {
      const [multiple, setMultiple] = createSignal(false)

      render(() => (
        <ToggleGroup
          multiple={multiple()}
          orientation="vertical"
          class={(state) => ['tg', { 'is-multi': state.multiple }]}
          style={(state) => ({ gap: state.multiple ? '8px' : '4px' })}
          render={(props, state) => (
            <section
              {...props}
              data-state-multi={String(state.multiple)}
              data-state-orient={state.orientation}
            />
          )}
        >
          <Toggle value="one">One</Toggle>
        </ToggleGroup>
      ))

      const group = screen.getByRole('group')
      expect(group.tagName).toBe('SECTION')
      expect(group.classList.contains('tg')).toBe(true)
      expect(group.classList.contains('is-multi')).toBe(false)
      expect(group.style.gap).toBe('4px')
      expect(group.getAttribute('data-state-multi')).toBe('false')
      expect(group.getAttribute('data-state-orient')).toBe('vertical')

      setMultiple(true)
      flush()
      expect(group.classList.contains('is-multi')).toBe(true)
      expect(group.style.gap).toBe('8px')
      expect(group.getAttribute('data-state-multi')).toBe('true')
    })
  })
})
