import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { REASONS } from '../../internals/reasons'
import { OTPField } from '../index'

function pasteText(target: HTMLElement, text: string): void {
  const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
  Object.defineProperty(pasteEvent, 'clipboardData', {
    value: {
      getData: (type: string) => (type === 'text/plain' ? text : ''),
    },
  })
  fireEvent(target, pasteEvent)
}

function pasteWithError(target: HTMLElement, error: Error): void {
  const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
  Object.defineProperty(pasteEvent, 'clipboardData', {
    value: {
      getData() {
        throw error
      },
    },
  })
  fireEvent(target, pasteEvent)
}

function OTPFieldTest(props: Omit<OTPField.Root.Props, 'children' | 'length'> = {}) {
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

describe('<OTPField.Input />', () => {
  it('renders one textbox per slot', () => {
    render(() => <OTPFieldTest />)
    flush()

    expect(screen.getAllByRole('textbox')).toHaveLength(6)
  })

  it('moves focus with arrow keys in LTR and RTL', () => {
    const { unmount } = render(() => <OTPFieldTest defaultValue="12" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[1]!.focus()
    flush()

    fireEvent.keyDown(inputs[1]!, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(inputs[2])

    fireEvent.keyDown(inputs[2]!, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(inputs[1])
    unmount()

    render(() => (
      <DirectionProvider direction="rtl">
        <OTPFieldTest defaultValue="12" />
      </DirectionProvider>
    ))
    flush()

    const rtlInputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    rtlInputs[1]!.focus()
    flush()

    fireEvent.keyDown(rtlInputs[1]!, { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(rtlInputs[2])

    fireEvent.keyDown(rtlInputs[2]!, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(rtlInputs[1])
  })

  it('redirects focus to the first empty slot when a later empty slot is focused', () => {
    render(() => <OTPFieldTest defaultValue="12" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[4]!.focus()
    flush()

    expect(document.activeElement).toBe(inputs[2])
  })

  it('moves focus to the next slot after typing and selects the last slot', () => {
    render(() => <OTPFieldTest defaultValue="1234" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[4]!.focus()
    flush()

    fireEvent.change(inputs[4]!, { target: { value: '5' } })
    expect(document.activeElement).toBe(inputs[5])

    fireEvent.change(inputs[5]!, { target: { value: '6' } })
    expect(document.activeElement).toBe(inputs[5])
    expect(inputs[5]!.selectionStart).toBe(0)
    expect(inputs[5]!.selectionEnd).toBe(1)
  })

  it('keeps focus in place when typing is canceled', () => {
    render(() => (
      <OTPFieldTest
        onValueChange={(_, details) => {
          details.cancel()
        }}
      />
    ))
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[0]!.focus()
    flush()

    fireEvent.change(inputs[0]!, { target: { value: '1' } })

    expect(inputs.map((i) => i.value)).toEqual(['', '', '', '', '', ''])
    expect(document.activeElement).toBe(inputs[0])
  })

  it('keeps the filled slot selected when typing an invalid character', () => {
    render(() => <OTPFieldTest defaultValue="1" />)
    flush()

    const [firstInput] = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    firstInput!.focus()
    flush()

    fireEvent.change(firstInput!, { target: { value: 'a' } })

    expect(firstInput!.value).toBe('1')
    expect(document.activeElement).toBe(firstInput)
    expect(firstInput!.selectionStart).toBe(0)
    expect(firstInput!.selectionEnd).toBe(1)
  })

  it('commits an IME composition once on compositionend instead of per intermediate change', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => <OTPFieldTest validationType="alphanumeric" onValueChange={onValueChange} />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    const firstInput = inputs[0]!
    firstInput.focus()
    flush()

    fireEvent.compositionStart(firstInput)
    fireEvent.change(firstInput, { target: { value: 'd' } })
    fireEvent.change(firstInput, { target: { value: 'dd' } })
    fireEvent.change(firstInput, { target: { value: 'ddd' } })

    expect(onValueChange).not.toHaveBeenCalled()
    expect(inputs.map((i) => i.value)).toEqual(['ddd', '', '', '', '', ''])

    fireEvent.compositionEnd(firstInput, { target: { value: 'ddd' } })

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenLastCalledWith('ddd', expect.anything())
    expect(inputs.map((i) => i.value)).toEqual(['d', 'd', 'd', '', '', ''])
    expect(document.activeElement).toBe(inputs[3])
  })

  it('ignores keyboard commands while a composition is buffered', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <OTPFieldTest validationType="alphanumeric" defaultValue="12" onValueChange={onValueChange} />
    ))
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    const thirdInput = inputs[2]!
    thirdInput.focus()
    flush()

    fireEvent.compositionStart(thirdInput)
    fireEvent.change(thirdInput, { target: { value: 'a' } })
    fireEvent.keyDown(thirdInput, { key: 'Backspace' })

    expect(onValueChange).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(thirdInput)
    expect(inputs.map((i) => i.value)).toEqual(['1', '2', 'a', '', '', ''])

    fireEvent.compositionEnd(thirdInput, { target: { value: '' } })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(inputs.map((i) => i.value)).toEqual(['1', '2', '', '', '', ''])
  })

  it('does not commit a composition that ends after becoming disabled or readOnly', () => {
    const [isDisabled, setIsDisabled] = createSignal(false)
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <OTPFieldTest
        validationType="alphanumeric"
        disabled={isDisabled()}
        onValueChange={onValueChange}
      />
    ))
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    const firstInput = inputs[0]!
    firstInput.focus()
    flush()

    fireEvent.compositionStart(firstInput)
    fireEvent.change(firstInput, { target: { value: 'abc' } })

    setIsDisabled(true)
    flush()

    fireEvent.compositionEnd(firstInput, { target: { value: 'abc' } })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports Home, End, ArrowUp, ArrowDown, and Ctrl/Cmd boundary jumps', () => {
    render(() => <OTPFieldTest defaultValue="1234" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[2]!.focus()
    flush()

    fireEvent.keyDown(inputs[2]!, { key: 'Home' })
    expect(document.activeElement).toBe(inputs[0])

    fireEvent.keyDown(inputs[0]!, { key: 'End' })
    expect(document.activeElement).toBe(inputs[4])

    fireEvent.keyDown(inputs[4]!, { key: 'ArrowUp' })
    expect(document.activeElement).toBe(inputs[0])

    fireEvent.keyDown(inputs[0]!, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(inputs[4])

    fireEvent.keyDown(inputs[4]!, { key: 'ArrowLeft', ctrlKey: true })
    expect(document.activeElement).toBe(inputs[0])

    fireEvent.keyDown(inputs[0]!, { key: 'ArrowRight', metaKey: true })
    expect(document.activeElement).toBe(inputs[4])
  })

  it('supports Backspace, Ctrl/Cmd+Backspace clear all, and Delete', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    render(() => <OTPFieldTest defaultValue="1234" onValueChange={onValueChange} />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>

    // Backspace on empty slot deletes previous character and moves focus back
    inputs[4]!.focus()
    flush()
    fireEvent.keyDown(inputs[4]!, { key: 'Backspace' })
    expect(inputs.map((i) => i.value)).toEqual(['1', '2', '3', '', '', ''])
    expect(document.activeElement).toBe(inputs[3])
    expect(onValueChange).toHaveBeenLastCalledWith(
      '123',
      expect.objectContaining({ reason: REASONS.keyboard }),
    )

    // Delete removes current slot character and keeps focus
    inputs[1]!.focus()
    flush()
    fireEvent.keyDown(inputs[1]!, { key: 'Delete' })
    expect(inputs.map((i) => i.value)).toEqual(['1', '3', '', '', '', ''])
    expect(document.activeElement).toBe(inputs[1])

    // Ctrl+Backspace clears all slots and moves focus to slot 0
    fireEvent.keyDown(inputs[1]!, { key: 'Backspace', ctrlKey: true })
    expect(inputs.map((i) => i.value)).toEqual(['', '', '', '', '', ''])
    expect(document.activeElement).toBe(inputs[0])
  })

  it('advances focus when typing the same character into a fully selected filled slot', () => {
    render(() => <OTPFieldTest defaultValue="12" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[1]!.focus()
    flush()
    inputs[1]!.setSelectionRange(0, 1)

    fireEvent.keyDown(inputs[1]!, { key: '2' })
    expect(document.activeElement).toBe(inputs[2])
  })

  it('distributes pasted values across slots and ignores clipboard read errors', () => {
    render(() => <OTPFieldTest defaultValue="12" />)
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    inputs[2]!.focus()
    flush()

    pasteText(inputs[2]!, '34 56')
    expect(inputs.map((i) => i.value)).toEqual(['1', '2', '3', '4', '5', '6'])
    expect(document.activeElement).toBe(inputs[5])

    pasteWithError(inputs[0]!, new Error('Clipboard blocked'))
    expect(inputs.map((i) => i.value)).toEqual(['1', '2', '3', '4', '5', '6'])
  })

  it('allows composed mousedown, focus, and blur handlers to prevent internal behavior', () => {
    render(() => (
      <div>
        <OTPField.Root data-testid="root" length={1}>
          <OTPField.Input
            onMouseDown={(e) => e.preventDefault()}
            onFocus={(e) => (e as any).preventBaseUIHandler()}
            onBlur={(e) => (e as any).preventBaseUIHandler()}
          />
        </OTPField.Root>
        <button type="button">Outside</button>
      </div>
    ))
    flush()

    const root = screen.getByTestId('root')
    const input = screen.getByRole('textbox') as HTMLInputElement

    expect(fireEvent.mouseDown(input)).toBe(false)
    expect(document.activeElement).not.toBe(input)

    input.focus()
    flush()
    expect(root.hasAttribute('data-focused')).toBe(false)
  })

  it('supports function class, style, ref, and render prop on OTPField.Input', () => {
    let capturedRef: HTMLInputElement | undefined

    render(() => (
      <OTPField.Root length={2} defaultValue="9">
        <OTPField.Input
          ref={(el) => {
            capturedRef = el
          }}
          class={(s) => (s.filled ? `slot-${s.index}-filled` : 'empty')}
          style={(s) => ({ 'font-weight': s.filled ? 'bold' : 'normal' })}
          render={(p, s) => <input {...(p as Record<string, unknown>)} data-slot-val={s.value} />}
        />
        <OTPField.Input />
      </OTPField.Root>
    ))
    flush()

    const inputs = screen.getAllByRole('textbox') as Array<HTMLInputElement>
    expect(inputs[0]!.classList.contains('slot-0-filled')).toBe(true)
    expect(inputs[0]!.getAttribute('data-slot-val')).toBe('9')
    expect(capturedRef).toBe(inputs[0])
  })
})
