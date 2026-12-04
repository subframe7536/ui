import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { Form } from '../../form'
import { Slider } from '../index'

describe('<Slider.Root />', () => {
  it('renders single-thumb slider with defaultValue and updates on keyboard', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root
        defaultValue={25}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
        data-testid="root"
      >
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const root = screen.getByTestId('root')
    const input = screen.getByRole('slider') as HTMLInputElement
    expect(root.getAttribute('role')).toBe('group')
    expect(root.getAttribute('data-orientation')).toBe('horizontal')
    expect(input.value).toBe('25')

    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(input.value).toBe('26')
    expect(onValueChange).toHaveBeenCalledWith(
      26,
      expect.objectContaining({ reason: 'keyboard', activeThumbIndex: 0 }),
    )
    expect(onValueCommitted).toHaveBeenCalledWith(
      26,
      expect.objectContaining({ reason: 'keyboard' }),
    )
  })

  it('supports controlled range slider and cancelable onValueChange', () => {
    const [val, setVal] = createSignal<Array<number>>([20, 80])
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root
        value={val()}
        onValueChange={(next, details) => {
          onValueChange(next, details)
          if (Array.isArray(next) && next[0] === 21) {
            details.cancel()
            return
          }
          setVal(next as Array<number>)
        }}
      >
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const sliders = screen.getAllByRole('slider') as Array<HTMLInputElement>
    expect(sliders).toHaveLength(2)
    expect(sliders[0]!.value).toBe('20')
    expect(sliders[1]!.value).toBe('80')

    // Canceled
    fireEvent.keyDown(sliders[0]!, { key: 'ArrowRight' })
    expect(sliders[0]!.value).toBe('20')
    expect(onValueChange).toHaveBeenCalledWith(
      [21, 80],
      expect.objectContaining({ isCanceled: true }),
    )

    // Allowed
    fireEvent.keyDown(sliders[1]!, { key: 'ArrowLeft' })
    expect(sliders[1]!.value).toBe('79')
  })

  it('resets uncontrolled value on native form reset', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <form data-testid="form">
        <Slider.Root defaultValue={30} name="volume" onValueChange={onValueChange}>
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </form>
    ))

    const input = screen.getByRole('slider') as HTMLInputElement
    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(input.value).toBe('31')

    const form = screen.getByTestId('form') as HTMLFormElement
    form.reset()
    fireEvent(form, new Event('reset'))

    expect(input.value).toBe('30')
    expect(onValueChange).toHaveBeenLastCalledWith(30, expect.objectContaining({ reason: 'none' }))
  })

  it('integrates with Field.Root and Form', () => {
    render(() => (
      <Form>
        <Field.Root name="brightness">
          <Field.Label>Brightness</Field.Label>
          <Slider.Root defaultValue={50} data-testid="root">
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </Field.Root>
      </Form>
    ))

    const root = screen.getByTestId('root')
    const input = screen.getByRole('slider')

    fireEvent.focus(input)
    expect(root.getAttribute('data-focused')).toBe('')

    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(root.getAttribute('data-dirty')).toBe('')
    expect(root.getAttribute('data-touched')).toBe('')

    fireEvent.blur(input)
    expect(root.hasAttribute('data-focused')).toBe(false)
  })
})
