import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { REASONS } from '../../internals/reasons'
import { Switch, SwitchRootDataAttributes, SwitchThumbDataAttributes } from '../index'

describe('<Switch.Root />', () => {
  it('toggles uncontrolled state on click and keyboard activation and mirrors data attributes on Root and Thumb', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <Switch.Root onCheckedChange={onCheckedChange}>
        <Switch.Thumb data-testid="thumb" />
      </Switch.Root>
    ))

    const sw = screen.getByRole('switch')
    const thumb = screen.getByTestId('thumb')

    expect(sw.tagName).toBe('SPAN')
    expect(sw.getAttribute('aria-checked')).toBe('false')
    expect(sw.getAttribute('tabindex')).toBe('0')
    expect(sw.hasAttribute(SwitchRootDataAttributes.unchecked)).toBe(true)
    expect(thumb.hasAttribute(SwitchThumbDataAttributes.unchecked)).toBe(true)

    fireEvent.click(sw)
    expect(sw.getAttribute('aria-checked')).toBe('true')
    expect(sw.hasAttribute(SwitchRootDataAttributes.checked)).toBe(true)
    expect(thumb.hasAttribute(SwitchThumbDataAttributes.checked)).toBe(true)
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true)
    expect(onCheckedChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.none)

    fireEvent.keyDown(sw, { key: 'Enter' })
    expect(sw.getAttribute('aria-checked')).toBe('false')

    fireEvent.keyDown(sw, { key: ' ' })
    fireEvent.keyUp(sw, { key: ' ' })
    expect(sw.getAttribute('aria-checked')).toBe('true')
  })

  it('supports controlled mode and cancelable onCheckedChange', () => {
    const [checked, setChecked] = createSignal(false)
    let cancelNext = true

    render(() => (
      <Switch.Root
        checked={checked()}
        onCheckedChange={(next, details) => {
          if (cancelNext) {
            details.cancel()
            return
          }
          setChecked(next)
        }}
      />
    ))

    const sw = screen.getByRole('switch')
    fireEvent.click(sw)
    expect(sw.getAttribute('aria-checked')).toBe('false')

    cancelNext = false
    fireEvent.click(sw)
    expect(sw.getAttribute('aria-checked')).toBe('true')

    setChecked(false)
    flush()
    expect(sw.getAttribute('aria-checked')).toBe('false')
  })

  it('respects disabled, readOnly, and required props', () => {
    const onCheckedChange = vi.fn<(...args: Array<any>) => any>()
    render(() => (
      <div>
        <Switch.Root disabled aria-label="disabled-sw" onCheckedChange={onCheckedChange} />
        <Switch.Root readOnly required aria-label="readonly-sw" onCheckedChange={onCheckedChange} />
      </div>
    ))

    const disabledSw = screen.getByRole('switch', { name: 'disabled-sw' })
    expect(disabledSw.getAttribute('aria-disabled')).toBe('true')
    expect(disabledSw.hasAttribute('disabled')).toBe(false)
    expect(disabledSw.hasAttribute(SwitchRootDataAttributes.disabled)).toBe(true)
    fireEvent.click(disabledSw)

    const readOnlySw = screen.getByRole('switch', { name: 'readonly-sw' })
    expect(readOnlySw.getAttribute('aria-readonly')).toBe('true')
    expect(readOnlySw.getAttribute('aria-required')).toBe('true')
    expect(readOnlySw.hasAttribute(SwitchRootDataAttributes.readonly)).toBe(true)
    expect(readOnlySw.hasAttribute(SwitchRootDataAttributes.required)).toBe(true)
    fireEvent.click(readOnlySw)

    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('submits name/value/uncheckedValue and resets via native form', () => {
    let inputEl: HTMLInputElement | undefined
    const { container } = render(() => (
      <form>
        <Switch.Root
          name="notifications"
          value="yes"
          uncheckedValue="no"
          inputRef={(el) => {
            inputEl = el
          }}
        />
      </form>
    ))

    const formEl = container.querySelector('form')!
    const sw = screen.getByRole('switch')

    expect(new FormData(formEl).get('notifications')).toBe('no')
    expect(inputEl?.type).toBe('checkbox')

    fireEvent.click(sw)
    flush()
    expect(new FormData(formEl).get('notifications')).toBe('yes')

    formEl.reset()
    flush()
    expect(sw.getAttribute('aria-checked')).toBe('false')
    expect(new FormData(formEl).get('notifications')).toBe('no')
  })

  it('integrates with Field.Root and Form validation and label association', () => {
    render(() => (
      <Form>
        <Field.Root name="airplane">
          <Field.Label>Airplane Mode</Field.Label>
          <Switch.Root required>
            <Switch.Thumb />
          </Switch.Root>
        </Field.Root>
      </Form>
    ))

    const sw = screen.getByRole('switch', { name: 'Airplane Mode' })
    expect(sw.hasAttribute(SwitchRootDataAttributes.filled)).toBe(false)

    fireEvent.focus(sw)
    expect(sw.hasAttribute(SwitchRootDataAttributes.focused)).toBe(true)

    fireEvent.click(sw)
    flush()
    expect(sw.hasAttribute(SwitchRootDataAttributes.filled)).toBe(true)
    expect(sw.hasAttribute(SwitchRootDataAttributes.dirty)).toBe(true)

    fireEvent.blur(sw)
    expect(sw.hasAttribute(SwitchRootDataAttributes.touched)).toBe(true)
  })

  it('supports native button rendering', () => {
    render(() => <Switch.Root render="button" nativeButton aria-label="Native" />)
    const sw = screen.getByRole('switch', { name: 'Native' })
    expect(sw.tagName).toBe('BUTTON')
    expect(sw.getAttribute('type')).toBe('button')
  })
})
