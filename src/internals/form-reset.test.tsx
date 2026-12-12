import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Input } from '../input'
import { NumberField } from '../number-field'
import { Textarea } from '../textarea'

import { createFormResetListener } from './form-reset'

describe('createFormResetListener', () => {
  it('invokes onReset when the enclosing form is reset', () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)

      return (
        <form data-testid="form">
          <input ref={setEl} />
        </form>
      )
    }

    render(() => <Sample />)
    fireEvent.reset(screen.getByTestId('form'))

    expect(onReset).toHaveBeenCalledTimes(1)
  })

  it('resolves form associated via the HTML `form` attribute outside the form tree', () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)

      return (
        <>
          <form id="external-form" data-testid="external-form" />
          <input ref={setEl} form="external-form" />
        </>
      )
    }

    render(() => <Sample />)
    fireEvent.reset(screen.getByTestId('external-form'))

    expect(onReset).toHaveBeenCalledTimes(1)
  })

  it('rebinds when the tracked element switches forms and cleans up on unmount', () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()
    const [activeForm, setActiveForm] = createSignal<'a' | 'b'>('a')
    const [mounted, setMounted] = createSignal(true)

    function TrackedControl() {
      const [inputA, setInputA] = createSignal<HTMLInputElement | null>(null)
      const [inputB, setInputB] = createSignal<HTMLInputElement | null>(null)

      createFormResetListener(() => (activeForm() === 'a' ? inputA() : inputB()), onReset)

      return (
        <>
          <form data-testid="form-a">
            <input ref={setInputA} />
          </form>
          <form data-testid="form-b">
            <input ref={setInputB} />
          </form>
        </>
      )
    }

    render(() => (
      <Show when={mounted()}>
        <TrackedControl />
      </Show>
    ))

    const formA = screen.getByTestId('form-a')
    const formB = screen.getByTestId('form-b')

    fireEvent.reset(formA)
    expect(onReset).toHaveBeenCalledTimes(1)

    fireEvent.reset(formB)
    expect(onReset).toHaveBeenCalledTimes(1)

    setActiveForm('b')
    flush()

    fireEvent.reset(formA)
    expect(onReset).toHaveBeenCalledTimes(1)

    fireEvent.reset(formB)
    expect(onReset).toHaveBeenCalledTimes(2)

    setMounted(false)
    flush()

    fireEvent.reset(formB)
    expect(onReset).toHaveBeenCalledTimes(2)
  })

  it('ignores reset events that have already been canceled via preventDefault()', () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)

      return (
        <form
          data-testid="form"
          onReset={(event) => {
            event.preventDefault()
          }}
        >
          <input ref={setEl} />
        </form>
      )
    }

    render(() => <Sample />)
    fireEvent.reset(screen.getByTestId('form'))

    expect(onReset).not.toHaveBeenCalled()
  })

  it('honors preventDefault() from a listener registered after the control mounts', async () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)
      return (
        <form data-testid="form">
          <input ref={setEl} />
        </form>
      )
    }

    render(() => <Sample />)
    const form = screen.getByTestId('form')
    form.addEventListener('reset', (event) => {
      event.preventDefault()
    })

    fireEvent.reset(form)
    await Promise.resolve()
    expect(onReset).not.toHaveBeenCalled()
  })

  it('honors preventDefault() from an ancestor bubble listener', async () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)
      return (
        <div
          onReset={(event) => {
            event.preventDefault()
          }}
        >
          <form data-testid="form">
            <input ref={setEl} />
          </form>
        </div>
      )
    }

    render(() => <Sample />)
    fireEvent.reset(screen.getByTestId('form'))
    await Promise.resolve()
    expect(onReset).not.toHaveBeenCalled()
  })

  it('still fires via microtask fallback when stopPropagation() is called without preventDefault()', async () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function Sample() {
      const [el, setEl] = createSignal<HTMLInputElement | null>(null)
      createFormResetListener(el, onReset)
      return (
        <form
          data-testid="form"
          onReset={(event) => {
            event.stopPropagation()
          }}
        >
          <input ref={setEl} />
        </form>
      )
    }

    render(() => <Sample />)
    fireEvent.reset(screen.getByTestId('form'))
    await Promise.resolve()
    expect(onReset).toHaveBeenCalledTimes(1)
  })

  it('resets uncontrolled controls synchronously for immediate submission while preserving controlled values', () => {
    const [controlled, setControlled] = createSignal('controlled-value')
    const submitted: Array<Record<string, FormDataEntryValue>> = []

    render(() => (
      <form
        data-testid="form"
        onSubmit={(event) => {
          event.preventDefault()
          submitted.push(Object.fromEntries(new FormData(event.currentTarget).entries()))
        }}
      >
        <Input name="uncontrolled" defaultValue="initial" data-testid="u" />
        <Input
          name="controlled"
          value={controlled()}
          onValueChange={(v) => setControlled(v)}
          data-testid="c"
        />
      </form>
    ))

    const form = screen.getByTestId('form') as HTMLFormElement
    const uncontrolledInput = screen.getByTestId('u') as HTMLInputElement
    fireEvent.input(uncontrolledInput, { target: { value: 'edited' } })
    expect(uncontrolledInput.value).toBe('edited')

    // Synchronous reset followed immediately by submit.
    form.reset()
    fireEvent.submit(form)

    expect(submitted).toEqual([
      {
        uncontrolled: 'initial',
        controlled: 'controlled-value',
      },
    ])
  })

  it('preserves updated controlled Input, Textarea, and NumberField values on stopPropagation() + native form.reset() + immediate FormData', () => {
    const [text, setText] = createSignal('v1')
    const [notes, setNotes] = createSignal('n1')
    const [amount, setAmount] = createSignal<number | null>(10)

    render(() => (
      <form
        data-testid="form"
        onReset={(event) => {
          event.stopPropagation()
        }}
      >
        <Input name="text" value={text()} onValueChange={(v) => setText(v)} />
        <Textarea name="notes" value={notes()} onValueChange={(v) => setNotes(v)} />
        <NumberField.Root name="amount" value={amount()} onValueChange={(v) => setAmount(v)}>
          <NumberField.Input />
        </NumberField.Root>
      </form>
    ))
    flush()

    // Update controlled values after initial mount so they diverge from mount-time defaults.
    setText('v2-updated')
    setNotes('n2-updated')
    setAmount(42)
    flush()

    const form = screen.getByTestId('form') as HTMLFormElement
    form.reset()
    const snapshot = Object.fromEntries(new FormData(form).entries())

    expect(snapshot).toEqual({
      text: 'v2-updated',
      notes: 'n2-updated',
      amount: '42',
    })
  })

  it('safely skips when the element has no associated form', () => {
    const onReset = vi.fn<(...args: Array<any>) => any>()

    function OrphanControl() {
      const [el, setEl] = createSignal<HTMLDivElement | null>(null)
      createFormResetListener(el, onReset)
      return <div ref={setEl}>No form</div>
    }

    expect(() => render(() => <OrphanControl />)).not.toThrow()
    expect(onReset).not.toHaveBeenCalled()
  })
})
