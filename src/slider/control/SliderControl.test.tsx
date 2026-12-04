import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { DirectionProvider } from '../../direction-provider'
import { Slider } from '../index'

function mockRect(el: Element, rect: Partial<DOMRect>) {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    right: 100,
    bottom: 20,
    width: 100,
    height: 20,
    x: 0,
    y: 0,
    toJSON: () => ({}),
    ...rect,
  })
}

describe('<Slider.Control />', () => {
  it('updates value on track pointerdown, drag pointermove, and commits on pointerup', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root
        defaultValue={20}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 15, right: 25, width: 10 })

    fireEvent.pointerDown(control, { button: 0, clientX: 50, clientY: 10, pointerType: 'mouse' })
    expect(control.getAttribute('data-dragging')).toBe('')
    expect(onValueChange).toHaveBeenCalledWith(
      50,
      expect.objectContaining({ reason: 'track-press', activeThumbIndex: 0 }),
    )

    const moveEvent = new Event('pointermove', { bubbles: true })
    Object.defineProperty(moveEvent, 'clientX', { value: 75 })
    Object.defineProperty(moveEvent, 'clientY', { value: 10 })
    Object.defineProperty(moveEvent, 'buttons', { value: 1 })
    document.dispatchEvent(moveEvent)
    flush()

    expect(onValueChange).toHaveBeenLastCalledWith(
      75,
      expect.objectContaining({ reason: 'drag', activeThumbIndex: 0 }),
    )

    const upEvent = new Event('pointerup', { bubbles: true })
    Object.defineProperty(upEvent, 'clientX', { value: 75 })
    Object.defineProperty(upEvent, 'clientY', { value: 10 })
    document.dispatchEvent(upEvent)
    flush()

    expect(control.hasAttribute('data-dragging')).toBe(false)
    expect(onValueCommitted).toHaveBeenCalledWith(75, expect.objectContaining({ reason: 'drag' }))
  })

  it('mirrors pointer coordinates in RTL direction', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <DirectionProvider direction="rtl">
        <Slider.Root defaultValue={20} onValueChange={onValueChange}>
          <Slider.Control data-testid="control">
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb data-testid="thumb" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </DirectionProvider>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 75, right: 85, width: 10 })

    // In RTL, clientX=20 from left is 80 from right => value 80
    fireEvent.pointerDown(control, { button: 0, clientX: 20, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenCalledWith(
      80,
      expect.objectContaining({ reason: 'track-press' }),
    )
  })

  it('calculates vertical orientation values from bottom to top', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} orientation="vertical" onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { top: 0, bottom: 100, height: 100, width: 20 })
    mockRect(thumb, { top: 75, bottom: 85, height: 10, width: 10 })

    // bottom=100, clientY=25 => valueSize=75 => value=75
    fireEvent.pointerDown(control, { button: 0, clientX: 10, clientY: 25, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenCalledWith(
      75,
      expect.objectContaining({ reason: 'track-press' }),
    )
  })
})
