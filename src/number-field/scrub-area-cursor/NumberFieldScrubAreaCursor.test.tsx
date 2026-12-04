import { fireEvent, render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { NumberField } from '../index'

describe('<NumberField.ScrubAreaCursor />', () => {
  const originalRequestPointerLock = document.body.requestPointerLock

  afterEach(() => {
    Object.defineProperty(document.body, 'requestPointerLock', {
      configurable: true,
      value: originalRequestPointerLock,
    })
  })

  it('renders cursor in document.body while scrubbing with mouse and pointer lock granted', async () => {
    Object.defineProperty(document.body, 'requestPointerLock', {
      configurable: true,
      value: vi.fn<(...args: Array<any>) => any>().mockResolvedValue(undefined),
    })

    render(() => (
      <NumberField.Root defaultValue={5}>
        <NumberField.ScrubArea data-testid="scrub">
          <span>Drag</span>
          <NumberField.ScrubAreaCursor data-testid="cursor">↔</NumberField.ScrubAreaCursor>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    expect(screen.queryByTestId('cursor')).toBeNull()

    fireEvent.pointerDown(screen.getByTestId('scrub'), {
      button: 0,
      pointerType: 'mouse',
      clientX: 100,
      clientY: 100,
    })
    await Promise.resolve()

    const cursor = screen.getByTestId('cursor')
    expect(cursor).toBeTruthy()
    expect(cursor.getAttribute('role')).toBe('presentation')
    expect(cursor.getAttribute('data-scrubbing')).toBe('')

    fireEvent.pointerUp(window, { button: 0, pointerType: 'mouse' })
    expect(screen.queryByTestId('cursor')).toBeNull()
  })

  it('does not render cursor for touch input', () => {
    render(() => (
      <NumberField.Root defaultValue={5}>
        <NumberField.ScrubArea data-testid="scrub">
          <span>Drag</span>
          <NumberField.ScrubAreaCursor data-testid="cursor">↔</NumberField.ScrubAreaCursor>
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    ))

    fireEvent.pointerDown(screen.getByTestId('scrub'), {
      button: 0,
      pointerType: 'touch',
    })

    expect(screen.queryByTestId('cursor')).toBeNull()
    fireEvent.pointerUp(window, { button: 0, pointerType: 'touch' })
  })
})
