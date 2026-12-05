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

function dispatchPointerEvent(
  target: EventTarget,
  type: 'pointermove' | 'pointerup' | 'pointercancel',
  coords: { clientX: number; clientY: number; buttons?: number; pointerId?: number },
) {
  const evt = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(evt, 'clientX', { value: coords.clientX })
  Object.defineProperty(evt, 'clientY', { value: coords.clientY })
  if (coords.buttons !== undefined) {
    Object.defineProperty(evt, 'buttons', { value: coords.buttons })
  }
  if (coords.pointerId !== undefined) {
    Object.defineProperty(evt, 'pointerId', { value: coords.pointerId })
  }
  target.dispatchEvent(evt)
  flush()
}

function dispatchTouchEvent(
  target: EventTarget,
  type: 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel',
  touch: { identifier: number; clientX: number; clientY: number },
) {
  const evt = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(evt, 'changedTouches', { value: [touch] })
  target.dispatchEvent(evt)
  flush()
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

    dispatchPointerEvent(document, 'pointermove', { clientX: 75, clientY: 10, buttons: 1 })
    expect(onValueChange).toHaveBeenLastCalledWith(
      75,
      expect.objectContaining({ reason: 'drag', activeThumbIndex: 0 }),
    )

    dispatchPointerEvent(document, 'pointerup', { clientX: 75, clientY: 10 })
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
    dispatchPointerEvent(document, 'pointerup', { clientX: 20, clientY: 10 })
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
    dispatchPointerEvent(document, 'pointerup', { clientX: 10, clientY: 25 })
  })

  it('ignores non-primary mouse buttons on pointerdown', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    mockRect(control, { left: 0, right: 100, width: 100 })

    fireEvent.pointerDown(control, { button: 2, clientX: 60, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(control.hasAttribute('data-dragging')).toBe(false)
  })

  it('ignores pointerdown when slider is disabled', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} disabled onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    mockRect(control, { left: 0, right: 100, width: 100 })

    fireEvent.pointerDown(control, { button: 0, clientX: 60, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(control.hasAttribute('data-dragging')).toBe(false)
  })

  it('ignores pointerdown when defaultPrevented by user handler', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} onValueChange={onValueChange}>
        <Slider.Control
          data-testid="control"
          onPointerDown={(event) => {
            event.preventDefault()
          }}
        >
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    mockRect(control, { left: 0, right: 100, width: 100 })

    fireEvent.pointerDown(control, { button: 0, clientX: 60, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('ignores pointerdown on a disabled thumb in a range slider', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={[20, 80]} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb-0" index={0} disabled />
            <Slider.Thumb data-testid="thumb-1" index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb0 = screen.getByTestId('thumb-0')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb0, { left: 15, right: 25, width: 10 })

    fireEvent.pointerDown(thumb0, { button: 0, clientX: 20, clientY: 10, pointerType: 'mouse' })
    dispatchPointerEvent(document, 'pointermove', { clientX: 40, clientY: 10, buttons: 1 })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('does not jump value on thumb pointerdown and preserves grab offset while dragging', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    // Thumb midpoint is 20 (left=15, width=10)
    mockRect(thumb, { left: 15, right: 25, width: 10 })

    // Press at clientX=24 (+4px from thumb midpoint)
    fireEvent.pointerDown(thumb, { button: 0, clientX: 24, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).not.toHaveBeenCalled()

    // Drag to clientX=54 => adjusted fingerX = 54 - 4 = 50
    dispatchPointerEvent(document, 'pointermove', { clientX: 54, clientY: 10, buttons: 1 })
    expect(onValueChange).toHaveBeenCalledWith(50, expect.objectContaining({ reason: 'drag' }))

    dispatchPointerEvent(document, 'pointerup', { clientX: 54, clientY: 10 })
  })

  it('does not fire onValueCommitted on pointerup if value never changed', () => {
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={50} onValueCommitted={onValueCommitted}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 45, right: 55, width: 10 })

    fireEvent.pointerDown(thumb, { button: 0, clientX: 50, clientY: 10, pointerType: 'mouse' })
    dispatchPointerEvent(document, 'pointerup', { clientX: 50, clientY: 10 })
    expect(onValueCommitted).not.toHaveBeenCalled()
  })

  it('ends dragging when pointermove reports buttons === 0', () => {
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} onValueCommitted={onValueCommitted}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 15, right: 25, width: 10 })

    fireEvent.pointerDown(control, { button: 0, clientX: 60, clientY: 10, pointerType: 'mouse' })
    expect(control.getAttribute('data-dragging')).toBe('')

    dispatchPointerEvent(document, 'pointermove', { clientX: 60, clientY: 10, buttons: 0 })
    expect(control.hasAttribute('data-dragging')).toBe(false)
    expect(onValueCommitted).toHaveBeenCalledWith(
      60,
      expect.objectContaining({ reason: 'track-press' }),
    )
  })

  it('ends dragging and commits on pointercancel', () => {
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={20} onValueCommitted={onValueCommitted}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 15, right: 25, width: 10 })

    fireEvent.pointerDown(control, { button: 0, clientX: 70, clientY: 10, pointerType: 'mouse' })
    expect(control.getAttribute('data-dragging')).toBe('')

    dispatchPointerEvent(document, 'pointercancel', { clientX: 70, clientY: 10 })
    expect(control.hasAttribute('data-dragging')).toBe(false)
    expect(onValueCommitted).toHaveBeenCalledWith(
      70,
      expect.objectContaining({ reason: 'track-press' }),
    )
  })

  it('selects the closest thumb on track press in a range slider', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={[20, 80]} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb-0" index={0} />
            <Slider.Thumb data-testid="thumb-1" index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb0 = screen.getByTestId('thumb-0')
    const thumb1 = screen.getByTestId('thumb-1')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb0, { left: 15, right: 25, width: 10 })
    mockRect(thumb1, { left: 75, right: 85, width: 10 })

    // Press at x=70, closer to thumb-1 (80) than thumb-0 (20)
    fireEvent.pointerDown(control, { button: 0, clientX: 70, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenCalledWith(
      [20, 70],
      expect.objectContaining({ reason: 'track-press', activeThumbIndex: 1 }),
    )
    dispatchPointerEvent(document, 'pointerup', { clientX: 70, clientY: 10 })

    // Press at x=30, closer to thumb-0 (20)
    fireEvent.pointerDown(control, { button: 0, clientX: 30, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenLastCalledWith(
      [30, 70],
      expect.objectContaining({ reason: 'track-press', activeThumbIndex: 0 }),
    )
    dispatchPointerEvent(document, 'pointerup', { clientX: 30, clientY: 10 })
  })

  it('activates the lower overlapping thumb when thumbs are stacked at max', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={[100, 100]} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb-0" index={0} />
            <Slider.Thumb data-testid="thumb-1" index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb0 = screen.getByTestId('thumb-0')
    const thumb1 = screen.getByTestId('thumb-1')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb0, { left: 95, right: 105, width: 10 })
    mockRect(thumb1, { left: 95, right: 105, width: 10 })

    // Pressing thumb-1 when both are at max should resolve to thumb-0 so dragging left separates them
    fireEvent.pointerDown(thumb1, { button: 0, clientX: 100, clientY: 10, pointerType: 'mouse' })
    dispatchPointerEvent(document, 'pointermove', { clientX: 60, clientY: 10, buttons: 1 })
    expect(onValueChange).toHaveBeenCalledWith(
      [60, 100],
      expect.objectContaining({ reason: 'drag', activeThumbIndex: 0 }),
    )
    dispatchPointerEvent(document, 'pointerup', { clientX: 60, clientY: 10 })
  })

  it('handles touchstart, touchmove, and touchend interactions', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()
    const onValueCommitted = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root
        defaultValue={10}
        onValueChange={onValueChange}
        onValueCommitted={onValueCommitted}
      >
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 5, right: 15, width: 10 })

    dispatchTouchEvent(control, 'touchstart', { identifier: 1, clientX: 40, clientY: 10 })
    expect(onValueChange).toHaveBeenCalledWith(
      40,
      expect.objectContaining({ reason: 'track-press', activeThumbIndex: 0 }),
    )

    dispatchTouchEvent(document, 'touchmove', { identifier: 1, clientX: 55, clientY: 10 })
    dispatchTouchEvent(document, 'touchmove', { identifier: 1, clientX: 65, clientY: 10 })
    dispatchTouchEvent(document, 'touchmove', { identifier: 1, clientX: 70, clientY: 10 })
    expect(control.getAttribute('data-dragging')).toBe('')
    expect(onValueChange).toHaveBeenLastCalledWith(
      70,
      expect.objectContaining({ reason: 'drag', activeThumbIndex: 0 }),
    )

    dispatchTouchEvent(document, 'touchend', { identifier: 1, clientX: 70, clientY: 10 })
    expect(control.hasAttribute('data-dragging')).toBe(false)
    expect(onValueCommitted).toHaveBeenCalledWith(70, expect.objectContaining({ reason: 'drag' }))
  })

  it('ignores touchstart when slider is disabled', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={10} disabled onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    mockRect(control, { left: 0, right: 100, width: 100 })

    dispatchTouchEvent(control, 'touchstart', { identifier: 1, clientX: 50, clientY: 10 })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('clamps pointer coordinates outside control bounds to min and max', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={50} min={10} max={90} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 100, right: 200, width: 100 })
    mockRect(thumb, { left: 145, right: 155, width: 10 })

    fireEvent.pointerDown(control, { button: 0, clientX: 50, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenLastCalledWith(10, expect.anything())

    dispatchPointerEvent(document, 'pointermove', { clientX: 260, clientY: 10, buttons: 1 })
    expect(onValueChange).toHaveBeenLastCalledWith(90, expect.anything())

    dispatchPointerEvent(document, 'pointerup', { clientX: 260, clientY: 10 })
  })

  it('rounds pointer values to the configured step', () => {
    const onValueChange = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <Slider.Root defaultValue={0} min={0} max={100} step={25} onValueChange={onValueChange}>
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Thumb data-testid="thumb" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    const thumb = screen.getByTestId('thumb')
    mockRect(control, { left: 0, right: 100, width: 100 })
    mockRect(thumb, { left: 0, right: 10, width: 10 })

    fireEvent.pointerDown(control, { button: 0, clientX: 39, clientY: 10, pointerType: 'mouse' })
    expect(onValueChange).toHaveBeenCalledWith(
      50,
      expect.objectContaining({ reason: 'track-press' }),
    )
    dispatchPointerEvent(document, 'pointerup', { clientX: 39, clientY: 10 })
  })

  it('supports render prop and function class and style props', () => {
    render(() => (
      <Slider.Root defaultValue={50} orientation="vertical">
        <Slider.Control
          data-testid="control"
          render={(props, state) => <section {...props} data-custom={state.orientation} />}
          class={(state) => `ctrl-${state.orientation}`}
          style={(state) => ({ cursor: state.disabled ? 'not-allowed' : 'pointer' })}
        >
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    ))

    const control = screen.getByTestId('control')
    expect(control.tagName).toBe('SECTION')
    expect(control.getAttribute('data-custom')).toBe('vertical')
    expect(control.className).toBe('ctrl-vertical')
    expect(control.style.cursor).toBe('pointer')
  })
})
