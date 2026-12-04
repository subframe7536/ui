import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { Input } from '../../input'
import { Dialog } from '../index'

describe('<Dialog.Root /> x <Form />', () => {
  it('validates and submits a Form inside Dialog.Popup and closes on valid submission', () => {
    const onFormSubmit = vi.fn<(...args: Array<any>) => any>()

    function DialogFormDemo() {
      const [open, setOpen] = createSignal(true)
      return (
        <Dialog.Root open={open()} onOpenChange={setOpen}>
          <Dialog.Portal>
            <Dialog.Popup>
              <Dialog.Title>Edit profile</Dialog.Title>
              <Form
                data-testid="dialog-form"
                onFormSubmit={(values, details) => {
                  onFormSubmit(values, details)
                  setOpen(false)
                }}
              >
                <Field.Root name="displayName" validate={(v) => (!v ? 'Name is required' : null)}>
                  <Field.Label>Display name</Field.Label>
                  <Input data-testid="name-input" />
                  <Field.Error />
                </Field.Root>
                <button type="submit">Save</button>
              </Form>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )
    }

    render(() => <DialogFormDemo />)

    const form = screen.getByTestId('dialog-form')
    fireEvent.submit(form)
    flush()
    expect(onFormSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Name is required')).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByTestId('name-input'))

    fireEvent.input(screen.getByTestId('name-input'), { target: { value: 'Ada Lovelace' } })
    fireEvent.submit(form)
    flush()

    expect(onFormSubmit).toHaveBeenCalledTimes(1)
    expect(onFormSubmit.mock.calls[0]![0]).toEqual({ displayName: 'Ada Lovelace' })
    expect(screen.queryByTestId('dialog-form')).toBeNull()
  })
})
