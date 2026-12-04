import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { REASONS } from '../../internals/reasons'
import { OTPField, OTPFieldInputDataAttributes, OTPFieldRootDataAttributes } from '../index'

function pasteText(target: HTMLElement, text: string): void {
  const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
  Object.defineProperty(pasteEvent, 'clipboardData', {
    value: {
      getData: (type: string) => (type === 'text/plain' ? text : ''),
    },
  })
  fireEvent(target, pasteEvent)
}

function OTPFieldSix(props: Omit<OTPField.Root.Props, 'children' | 'length'> = {}) {
  return (
    <OTPField.Root length={6} {...props}>
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
    </OTPField.Root>
  )
}

function getSlotValues(): string {
  return (screen.getAllByRole('textbox') as Array<HTMLInputElement>)
    .map((input) => input.value)
    .join('')
}

describe('<OTPField.Root />', () => {
  describe('value handling', () => {
    it('splits the default value across inputs and clamps overlong values', () => {
      render(() => <OTPFieldSix defaultValue="12a34b56c7" name="otp" />)
      flush()

      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      const hiddenInput = document.querySelector<HTMLInputElement>('input[name="otp"]')

      expect(inputs.map((i) => i.value)).toEqual(['1', '2', '3', '4', '5', '6'])
      expect(inputs[0]!.getAttribute('maxlength')).toBe('6')
      for (const input of inputs.slice(1)) {
        expect(input.hasAttribute('maxlength')).toBe(false)
      }
      expect(hiddenInput?.value).toBe('123456')
    })

    it('supports grouped layouts with Separator without affecting slot ordering', () => {
      render(() => (
        <OTPField.Root defaultValue="123456" length={6}>
          <div data-testid="first-group">
            <OTPField.Input />
            <OTPField.Input />
            <OTPField.Input />
          </div>
          <OTPField.Separator>-</OTPField.Separator>
          <div data-testid="second-group">
            <OTPField.Input />
            <OTPField.Input />
            <OTPField.Input />
          </div>
        </OTPField.Root>
      ))
      flush()

      const root = screen.getByRole('group')
      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>

      expect(root.contains(screen.getByTestId('first-group'))).toBe(true)
      expect(root.contains(screen.getByTestId('second-group'))).toBe(true)
      expect(screen.getByText('-')).toBeTruthy()
      expect(inputs.map((i) => i.value)).toEqual(['1', '2', '3', '4', '5', '6'])
    })

    it('updates rendered value in controlled mode', () => {
      const [val, setVal] = createSignal('123456')

      render(() => <OTPFieldSix value={val()} />)
      flush()
      expect(getSlotValues()).toBe('123456')

      setVal('654321')
      flush()
      expect(getSlotValues()).toBe('654321')
    })

    it('redirects focus when controlled value shrinks externally', () => {
      const [val, setVal] = createSignal('123456')

      render(() => <OTPFieldSix value={val()} />)
      flush()

      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      inputs[5]!.focus()
      flush()
      expect(document.activeElement).toBe(inputs[5])

      setVal('12')
      flush()
      expect(document.activeElement).toBe(inputs[2])
    })
  })

  describe('prop: validationType & normalizeValue', () => {
    it('supports alpha and alphanumeric validation types with matching patterns and inputMode', () => {
      const { unmount } = render(() => (
        <OTPFieldSix defaultValue="1a2b3Cd4" validationType="alpha" name="otp-alpha" />
      ))
      flush()

      const alphaInputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      expect(alphaInputs.map((i) => i.value)).toEqual(['a', 'b', 'C', 'd', '', ''])
      expect(alphaInputs[0]!.getAttribute('pattern')).toBe('[a-zA-Z]{1}')
      expect(alphaInputs[0]!.getAttribute('inputmode')).toBe('text')

      const alphaHidden = document.querySelector<HTMLInputElement>('input[name="otp-alpha"]')
      expect(alphaHidden?.getAttribute('pattern')).toBe('[a-zA-Z]{6}')
      unmount()

      render(() => <OTPFieldSix validationType="alphanumeric" name="otp-alnum" />)
      flush()

      const alnumInputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      fireEvent.change(alnumInputs[0]!, { target: { value: 'A1-B2c3' } })
      expect(getSlotValues()).toBe('A1B2c3')
      expect(alnumInputs[0]!.getAttribute('pattern')).toBe('[a-zA-Z0-9]{1}')
    })

    it('omits pattern when validationType is none and respects inputMode override', () => {
      render(() => <OTPFieldSix name="otp-none" validationType="none" inputMode="numeric" />)
      flush()

      const [firstInput] = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      const hiddenInput = document.querySelector<HTMLInputElement>('input[name="otp-none"]')

      expect(firstInput!.hasAttribute('pattern')).toBe(false)
      expect(hiddenInput?.hasAttribute('pattern')).toBe(false)
      expect(firstInput!.getAttribute('inputmode')).toBe('numeric')
      expect(hiddenInput?.getAttribute('inputmode')).toBe('numeric')
    })

    it('composes normalizeValue with built-in validation for typing and pasting', () => {
      render(() => (
        <OTPFieldSix
          validationType="alphanumeric"
          normalizeValue={(value) => value.toUpperCase()}
        />
      ))
      flush()

      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      fireEvent.change(inputs[0]!, { target: { value: 'a!' } })
      expect(getSlotValues()).toBe('A')
      expect(document.activeElement).toBe(inputs[1])

      pasteText(inputs[0]!, 'ab-12 cd!')
      expect(getSlotValues()).toBe('AB12CD')
    })
  })

  describe('callbacks: onValueChange, onValueInvalid, onValueComplete, autoSubmit', () => {
    it('fires onValueInvalid when rejected characters are entered or pasted', () => {
      const onValueInvalid = vi.fn<(...args: Array<any>) => any>()
      const onValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => <OTPFieldSix onValueChange={onValueChange} onValueInvalid={onValueInvalid} />)
      flush()

      const [firstInput] = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      fireEvent.change(firstInput!, { target: { value: '1a' } })

      expect(onValueInvalid).toHaveBeenCalledTimes(1)
      expect(onValueInvalid.mock.calls[0]![0]).toBe('1a')
      expect(onValueInvalid.mock.calls[0]![1].reason).toBe(REASONS.inputChange)
      expect(onValueChange).toHaveBeenCalledWith(
        '1',
        expect.objectContaining({ reason: 'input-change' }),
      )

      pasteText(firstInput!, '12ab34')
      expect(onValueInvalid).toHaveBeenCalledTimes(2)
      expect(onValueInvalid.mock.calls[1]![0]).toBe('12ab34')
      expect(onValueInvalid.mock.calls[1]![1].reason).toBe('input-paste')
    })

    it('fires onValueComplete when all slots are filled and supports autoSubmit', () => {
      const onValueComplete = vi.fn<(...args: Array<any>) => any>()
      const handleSubmit = vi.fn<(...args: Array<any>) => any>((e: SubmitEvent) =>
        e.preventDefault(),
      )

      render(() => (
        <form data-testid="form" onSubmit={handleSubmit}>
          <OTPFieldSix defaultValue="12345" autoSubmit onValueComplete={onValueComplete} />
        </form>
      ))
      flush()

      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      inputs[5]!.focus()
      flush()

      fireEvent.change(inputs[5]!, { target: { value: '6' } })

      expect(onValueComplete).toHaveBeenCalledTimes(1)
      expect(onValueComplete.mock.calls[0]![0]).toBe('123456')
      expect(onValueComplete.mock.calls[0]![1].reason).toBe(REASONS.inputChange)
      expect(handleSubmit).toHaveBeenCalledTimes(1)
    })

    it('fires onValueComplete when pasting a complete value even if already complete', () => {
      const onValueComplete = vi.fn<(...args: Array<any>) => any>()
      const onValueChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <OTPFieldSix
          defaultValue="123456"
          onValueChange={onValueChange}
          onValueComplete={onValueComplete}
        />
      ))
      flush()

      const [firstInput] = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      pasteText(firstInput!, '123456')

      expect(onValueChange).not.toHaveBeenCalled()
      expect(onValueComplete).toHaveBeenCalledTimes(1)
      expect(onValueComplete.mock.calls[0]![0]).toBe('123456')
      expect(onValueComplete.mock.calls[0]![1].reason).toBe('input-paste')
    })
  })

  describe('props: mask, disabled, readOnly, required, id, data attributes', () => {
    it('masks inputs with type="password" when mask is true', () => {
      const { container } = render(() => <OTPFieldSix mask defaultValue="12" />)
      flush()

      const passwordInputs = container.querySelectorAll('input[type="password"]')
      expect(passwordInputs).toHaveLength(6)
    })

    it('applies root and input data attributes and derives sequential slot ids', () => {
      render(() => (
        <OTPFieldSix data-testid="root" id="otp" defaultValue="123456" disabled readOnly required />
      ))
      flush()

      const root = screen.getByTestId('root')
      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>

      expect(root.hasAttribute(OTPFieldRootDataAttributes.complete)).toBe(true)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.filled)).toBe(true)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.disabled)).toBe(true)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.readonly)).toBe(true)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.required)).toBe(true)

      expect(inputs[0]!.id).toBe('otp')
      expect(inputs[1]!.id).toBe('otp-2')
      expect(inputs[5]!.id).toBe('otp-6')
      expect(inputs[0]!.hasAttribute(OTPFieldInputDataAttributes.complete)).toBe(true)
      expect(inputs[0]!.hasAttribute(OTPFieldInputDataAttributes.filled)).toBe(true)
      expect(inputs[0]!.hasAttribute(OTPFieldInputDataAttributes.disabled)).toBe(true)
      expect(inputs[0]!.hasAttribute(OTPFieldInputDataAttributes.readonly)).toBe(true)
      expect(inputs[0]!.hasAttribute(OTPFieldInputDataAttributes.required)).toBe(true)
    })

    it('supports function class, style, ref, and render prop', () => {
      let capturedRef: HTMLDivElement | undefined

      render(() => (
        <OTPField.Root
          length={2}
          defaultValue="12"
          ref={(el) => {
            capturedRef = el
          }}
          class={(s) => (s.complete ? 'is-complete' : 'incomplete')}
          style={(s) => ({ opacity: s.complete ? 1 : 0.5 })}
          render={(p, s) => <section {...(p as Record<string, unknown>)} data-len={s.length} />}
        >
          <OTPField.Input />
          <OTPField.Input />
        </OTPField.Root>
      ))
      flush()

      const root = screen.getByRole('group')
      expect(root.tagName).toBe('SECTION')
      expect(root.classList.contains('is-complete')).toBe(true)
      expect(root.getAttribute('data-len')).toBe('2')
      expect(capturedRef).toBe(root)
    })
  })

  describe('field, Form & native form reset integration', () => {
    it('integrates with Field.Root label, description, dirty, touched, and native form reset', () => {
      render(() => (
        <Form data-testid="form">
          <Field.Root name="code">
            <Field.Label>Verification code</Field.Label>
            <Field.Description>Enter the 6-digit code</Field.Description>
            <OTPFieldSix data-testid="otp-root" defaultValue="12" />
          </Field.Root>
        </Form>
      ))
      flush()

      const root = screen.getByTestId('otp-root')
      const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
      const label = screen.getByText('Verification code')
      const description = screen.getByText('Enter the 6-digit code')

      expect(root.getAttribute('aria-labelledby')).toBe(label.id)
      expect(root.getAttribute('aria-describedby')).toContain(description.id)
      expect(inputs[0]!.getAttribute('aria-labelledby')).toBe(label.id)

      inputs[2]!.focus()
      flush()
      expect(root.hasAttribute(OTPFieldRootDataAttributes.focused)).toBe(true)

      fireEvent.change(inputs[2]!, { target: { value: '3' } })
      expect(getSlotValues()).toBe('123')
      expect(root.hasAttribute(OTPFieldRootDataAttributes.dirty)).toBe(true)

      fireEvent.blur(inputs[3]!)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.touched)).toBe(true)
      expect(root.hasAttribute(OTPFieldRootDataAttributes.focused)).toBe(false)

      const form = screen.getByTestId('form') as HTMLFormElement
      form.reset()
      flush()
      expect(getSlotValues()).toBe('12')
    })

    it('updates value when hidden input receives autofill change', () => {
      render(() => <OTPFieldSix name="otp-auto" />)
      flush()

      const hiddenInput = document.querySelector<HTMLInputElement>('input[name="otp-auto"]')!
      fireEvent.change(hiddenInput, { target: { value: '987654' } })

      expect(getSlotValues()).toBe('987654')
    })
  })
})
