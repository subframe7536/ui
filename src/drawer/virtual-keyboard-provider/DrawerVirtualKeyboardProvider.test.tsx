import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Drawer } from '../index'

import { useDrawerVirtualKeyboardContext } from './DrawerVirtualKeyboardContext'
import type { DrawerVirtualKeyboardContextValue } from './DrawerVirtualKeyboardContext'

afterEach(cleanup)

function mockVisualViewport(height: number, initialOffsetTop = 0, initialScale = 1) {
  const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'visualViewport')
  const listeners = new Map<string, Set<EventListener>>()

  const visualViewport = {
    height,
    offsetTop: initialOffsetTop,
    scale: initialScale,
    addEventListener(type: string, listener: EventListener) {
      let set = listeners.get(type)
      if (!set) {
        set = new Set()
        listeners.set(type, set)
      }
      set.add(listener)
    },
    removeEventListener(type: string, listener: EventListener) {
      listeners.get(type)?.delete(listener)
    },
  }

  Object.defineProperty(window, 'visualViewport', {
    configurable: true,
    value: visualViewport as unknown as VisualViewport,
  })

  function emit(type: string) {
    listeners.get(type)?.forEach((listener) => listener(new Event(type)))
  }

  return {
    listenerCount(type: string) {
      return listeners.get(type)?.size ?? 0
    },
    restore() {
      if (originalDescriptor) {
        Object.defineProperty(window, 'visualViewport', originalDescriptor)
      } else {
        Object.defineProperty(window, 'visualViewport', {
          configurable: true,
          value: undefined,
        })
      }
    },
    resize(nextHeight: number) {
      visualViewport.height = nextHeight
      emit('resize')
    },
    setScale(nextScale: number) {
      visualViewport.scale = nextScale
      emit('resize')
    },
    scroll(nextOffsetTop: number, nextHeight?: number) {
      visualViewport.offsetTop = nextOffsetTop
      if (nextHeight !== undefined) {
        visualViewport.height = nextHeight
      }
      emit('scroll')
    },
  }
}

function mockWindowInnerHeight(innerHeight: number) {
  const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'innerHeight')

  const setHeight = (value: number) => {
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value,
    })
  }

  setHeight(innerHeight)

  return {
    set(nextHeight: number) {
      setHeight(nextHeight)
      window.dispatchEvent(new Event('resize'))
    },
    restore() {
      if (originalDescriptor) {
        Object.defineProperty(window, 'innerHeight', originalDescriptor)
      }
    },
  }
}

function createTouchEvent(
  type: string,
  touches: Array<{ clientX: number; clientY: number }>,
): TouchEvent {
  const event = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'touches', { value: touches })
  Object.defineProperty(event, 'changedTouches', { value: touches })
  return event as unknown as TouchEvent
}

describe('<Drawer.VirtualKeyboardProvider />', () => {
  describe('keyboard input classification', () => {
    function measureSupportedInputInset(inputType: string) {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="field" type={inputType} />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').focus()
        return screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset')
      } finally {
        vv.restore()
        inner.restore()
      }
    }

    it('tracks keyboard inset for <input type="text">', () => {
      expect(measureSupportedInputInset('text')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="email">', () => {
      expect(measureSupportedInputInset('email')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="number">', () => {
      expect(measureSupportedInputInset('number')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="password">', () => {
      expect(measureSupportedInputInset('password')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="search">', () => {
      expect(measureSupportedInputInset('search')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="tel">', () => {
      expect(measureSupportedInputInset('tel')).toBe('300px')
    })

    it('tracks keyboard inset for <input type="url">', () => {
      expect(measureSupportedInputInset('url')).toBe('300px')
    })

    it('tracks keyboard inset for <input> without explicit type attribute', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="field" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('tracks keyboard inset for editable <textarea>', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <textarea data-testid="field" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('tracks keyboard inset for contenteditable elements', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <div data-testid="editable" contenteditable="true" tabindex={0}>
                      Editable
                    </div>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const editable = screen.getByTestId('editable')
        Object.defineProperty(editable, 'isContentEditable', { configurable: true, value: true })
        editable.focus()

        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    function measureUnsupportedInputInset(inputType: string) {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="field" type={inputType} />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const field = screen.getByTestId('field')
        field.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
        return screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset')
      } finally {
        vv.restore()
        inner.restore()
      }
    }

    it('ignores non-keyboard <input type="date">', () => {
      expect(measureUnsupportedInputInset('date')).toBe('0px')
    })

    it('ignores non-keyboard <input type="checkbox">', () => {
      expect(measureUnsupportedInputInset('checkbox')).toBe('0px')
    })

    it('ignores non-keyboard <input type="radio">', () => {
      expect(measureUnsupportedInputInset('radio')).toBe('0px')
    })

    it('ignores non-keyboard <input type="button">', () => {
      expect(measureUnsupportedInputInset('button')).toBe('0px')
    })

    it('ignores non-keyboard <input type="submit">', () => {
      expect(measureUnsupportedInputInset('submit')).toBe('0px')
    })

    it('ignores non-keyboard <input type="reset">', () => {
      expect(measureUnsupportedInputInset('reset')).toBe('0px')
    })

    it('ignores non-keyboard <input type="range">', () => {
      expect(measureUnsupportedInputInset('range')).toBe('0px')
    })

    it('ignores non-keyboard <input type="color">', () => {
      expect(measureUnsupportedInputInset('color')).toBe('0px')
    })

    it('ignores non-keyboard <input type="file">', () => {
      expect(measureUnsupportedInputInset('file')).toBe('0px')
    })

    it('ignores non-keyboard <input type="time">', () => {
      expect(measureUnsupportedInputInset('time')).toBe('0px')
    })

    it('ignores non-keyboard <input type="month">', () => {
      expect(measureUnsupportedInputInset('month')).toBe('0px')
    })

    it('ignores non-keyboard <input type="week">', () => {
      expect(measureUnsupportedInputInset('week')).toBe('0px')
    })

    it('ignores non-keyboard <input type="hidden">', () => {
      expect(measureUnsupportedInputInset('hidden')).toBe('0px')
    })

    it('ignores disabled <input type="text">', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="field" type="text" disabled />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores readonly <input type="text">', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="field" type="text" readonly />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores disabled <textarea>', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <textarea data-testid="field" disabled />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores readonly <textarea>', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <textarea data-testid="field" readonly />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('field').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores <button> focus inside viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <button type="button" data-testid="btn">
                      Action
                    </button>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('btn').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores <select> focus inside viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <select data-testid="sel">
                      <option value="1">One</option>
                    </select>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('sel').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores non-editable focusable <div> inside viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <div data-testid="box" tabindex={0}>
                      Box
                    </div>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('box').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores keyboard input located outside the drawer viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <>
            <input data-testid="outside-input" type="text" />
            <Drawer.Root open modal={false}>
              <Drawer.VirtualKeyboardProvider>
                <Drawer.Portal>
                  <Drawer.Viewport data-testid="viewport">
                    <Drawer.Popup>Drawer</Drawer.Popup>
                  </Drawer.Viewport>
                </Drawer.Portal>
              </Drawer.VirtualKeyboardProvider>
            </Drawer.Root>
          </>
        ))

        screen.getByTestId('outside-input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })
  })

  describe('visualViewport inset calculation', () => {
    it('sets --drawer-keyboard-inset when a keyboard input is focused and visualViewport shrinks', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const input = screen.getByTestId('input')

        input.focus()
        vv.resize(500)

        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        input.blur()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('treats exact 60px overlap as below threshold and sets 0px', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.resize(740)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('sets 61px inset when overlap is 61px (just above 60px threshold)', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.resize(739)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('61px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ceils fractional overlap values', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.resize(679.8)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('121px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('computes --drawer-keyboard-inset accounting for non-zero visualViewport.offsetTop', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="email" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.scroll(40, 500)

        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('260px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when visualViewport.offsetTop reduces overlap to <= 60px', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        vv.scroll(250, 500)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when visualViewport expands back to full window height', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        vv.resize(800)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('clamps negative overlap to 0px when visualViewport.height exceeds window.innerHeight', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(900)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('recalculates inset on window resize event', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        inner.set(900)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('400px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores pinch-zoomed viewports (scale > 1) and sets 0px', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.setScale(1.5)
        vv.resize(500)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('ignores zoomed-out viewports (scale < 1) and sets 0px', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500, 0, 0.8)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('restores inset when visualViewport.scale returns to 1', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500, 0, 2)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')

        vv.setScale(1)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('handles missing window.visualViewport gracefully by setting 0px', () => {
      const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'visualViewport')
      Object.defineProperty(window, 'visualViewport', { configurable: true, value: undefined })

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        if (originalDescriptor) {
          Object.defineProperty(window, 'visualViewport', originalDescriptor)
        }
      }
    })

    it('updates inset across multiple consecutive visualViewport resizes', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        screen.getByTestId('input').focus()

        vv.resize(650)
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('150px')

        vv.resize(520)
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('280px')

        vv.resize(460)
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('340px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('does not apply inset when visualViewport shrinks without a focused keyboard input', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        vv.resize(450)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('handles visualViewport scroll events with unchanged height', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        vv.scroll(100)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('200px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })
  })

  describe('focus transitions', () => {
    it('applies inset immediately on focusin when visualViewport is already shrunk', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(480)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('320px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('keeps inset when focus moves directly to another keyboard input', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input-a" type="text" />
                    <input data-testid="input-b" type="email" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const inputA = screen.getByTestId('input-a')
        const inputB = screen.getByTestId('input-b')

        inputA.focus()
        vv.resize(500)
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        inputA.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: inputB }))
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('keeps inset when focus moves directly from input to textarea', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input-a" type="text" />
                    <textarea data-testid="input-b" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const inputA = screen.getByTestId('input-a')
        const inputB = screen.getByTestId('input-b')

        inputA.focus()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        inputA.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: inputB }))
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('keeps inset when focus moves directly to a contenteditable element inside viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input-a" type="text" />
                    <div data-testid="editable" contenteditable="true" tabindex={0} />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const inputA = screen.getByTestId('input-a')
        const editable = screen.getByTestId('editable')
        Object.defineProperty(editable, 'isContentEditable', { configurable: true, value: true })

        inputA.focus()
        inputA.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: editable }))
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when focusout moves to null relatedTarget', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const input = screen.getByTestId('input')
        input.focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when focusout moves to a button inside viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                    <button type="button" data-testid="btn">
                      Submit
                    </button>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const input = screen.getByTestId('input')
        const btn = screen.getByTestId('btn')

        input.focus()
        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: btn }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when focusout moves to a disabled input', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                    <input data-testid="disabled-input" type="text" disabled />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const input = screen.getByTestId('input')
        const disabledInput = screen.getByTestId('disabled-input')

        input.focus()
        input.dispatchEvent(
          new FocusEvent('focusout', { bubbles: true, relatedTarget: disabledInput }),
        )
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when focusout moves to a readonly input', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                    <input data-testid="ro-input" type="text" readonly />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const input = screen.getByTestId('input')
        const roInput = screen.getByTestId('ro-input')

        input.focus()
        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: roInput }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px when focusout moves to a keyboard input outside the viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <>
            <input data-testid="outside" type="text" />
            <Drawer.Root open modal={false}>
              <Drawer.VirtualKeyboardProvider>
                <Drawer.Portal>
                  <Drawer.Viewport data-testid="viewport">
                    <Drawer.Popup>
                      <input data-testid="inside" type="text" />
                    </Drawer.Popup>
                  </Drawer.Viewport>
                </Drawer.Portal>
              </Drawer.VirtualKeyboardProvider>
            </Drawer.Root>
          </>
        ))

        const inside = screen.getByTestId('inside')
        const outside = screen.getByTestId('outside')

        inside.focus()
        inside.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: outside }))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px on focusin to a non-keyboard input after focusing a text input', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="text-input" type="text" />
                    <input data-testid="date-input" type="date" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('text-input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        screen.getByTestId('date-input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('resets inset to 0px on focusin to an input outside the viewport', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <>
            <input data-testid="outside" type="text" />
            <Drawer.Root open modal={false}>
              <Drawer.VirtualKeyboardProvider>
                <Drawer.Portal>
                  <Drawer.Viewport data-testid="viewport">
                    <Drawer.Popup>
                      <input data-testid="inside" type="text" />
                    </Drawer.Popup>
                  </Drawer.Viewport>
                </Drawer.Portal>
              </Drawer.VirtualKeyboardProvider>
            </Drawer.Root>
          </>
        ))

        screen.getByTestId('inside').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        screen.getByTestId('outside').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('detects an input that is already focused via initialFocus when drawer opens', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)
      let inputRef: HTMLInputElement | undefined

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup initialFocus={() => inputRef}>
                    <input ref={(el) => (inputRef = el)} data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        expect(document.activeElement).toBe(screen.getByTestId('input'))
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('clears tracked target after blur so subsequent visualViewport resizes stay at 0px', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const input = screen.getByTestId('input')
        input.focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')

        input.blur()
        vv.resize(400)
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })
  })

  describe('drawer lifecycle, nested drawers, and cleanup', () => {
    it('removes --drawer-keyboard-inset when drawer closes', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)
      const [open, setOpen] = createSignal(true)

      try {
        render(() => (
          <Drawer.Root open={open()} modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal keepMounted>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        screen.getByTestId('input').focus()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        setOpen(false)
        flush()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('re-applies --drawer-keyboard-inset when drawer re-opens and input is focused', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)
      const [open, setOpen] = createSignal(true)

      try {
        render(() => (
          <Drawer.Root open={open()} modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal keepMounted>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const input = screen.getByTestId('input')

        input.focus()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        setOpen(false)
        flush()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('')

        setOpen(true)
        flush()
        input.focus()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('detaches visualViewport listeners on unmount', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(800)

      try {
        const { unmount } = render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        expect(vv.listenerCount('resize')).toBeGreaterThanOrEqual(1)
        expect(vv.listenerCount('scroll')).toBeGreaterThanOrEqual(1)

        unmount()
        expect(vv.listenerCount('resize')).toBe(0)
        expect(vv.listenerCount('scroll')).toBe(0)
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('renders safely without a Drawer.Viewport mounted', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        expect(() =>
          render(() => (
            <Drawer.Root open={false}>
              <Drawer.VirtualKeyboardProvider>
                <div data-testid="child">No Viewport Yet</div>
              </Drawer.VirtualKeyboardProvider>
            </Drawer.Root>
          )),
        ).not.toThrow()
        expect(screen.getByTestId('child')).toBeTruthy()
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('sets inset to 0px on parent drawer when a nested drawer opens', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root defaultOpen modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="parent-viewport">
                  <Drawer.Popup>
                    <input data-testid="parent-input" type="text" />
                    <Drawer.Root modal={false}>
                      <Drawer.Trigger>Open Nested</Drawer.Trigger>
                      <Drawer.Portal>
                        <Drawer.Viewport data-testid="child-viewport">
                          <Drawer.Popup>
                            Child
                            <Drawer.Close>Close Nested</Drawer.Close>
                          </Drawer.Popup>
                        </Drawer.Viewport>
                      </Drawer.Portal>
                    </Drawer.Root>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const parentViewport = screen.getByTestId('parent-viewport')
        const parentInput = screen.getByTestId('parent-input')

        parentInput.focus()
        expect(parentViewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

        fireEvent.click(screen.getByRole('button', { name: 'Open Nested' }))
        expect(parentViewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('restores inset on parent drawer after nested drawer closes and parent input is refocused', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root defaultOpen modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="parent-viewport">
                  <Drawer.Popup>
                    <input data-testid="parent-input" type="text" />
                    <Drawer.Root modal={false}>
                      <Drawer.Trigger>Open Nested</Drawer.Trigger>
                      <Drawer.Portal>
                        <Drawer.Viewport>
                          <Drawer.Popup>
                            <Drawer.Close>Close Nested</Drawer.Close>
                          </Drawer.Popup>
                        </Drawer.Viewport>
                      </Drawer.Portal>
                    </Drawer.Root>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const parentViewport = screen.getByTestId('parent-viewport')
        const parentInput = screen.getByTestId('parent-input')

        fireEvent.click(screen.getByRole('button', { name: 'Open Nested' }))
        fireEvent.click(screen.getByRole('button', { name: 'Close Nested' }))

        parentInput.focus()
        expect(parentViewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('supports nested drawer having its own VirtualKeyboardProvider', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root defaultOpen modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="parent-viewport">
                  <Drawer.Popup>
                    <Drawer.Root defaultOpen modal={false}>
                      <Drawer.VirtualKeyboardProvider>
                        <Drawer.Portal>
                          <Drawer.Viewport data-testid="child-viewport">
                            <Drawer.Popup>
                              <input data-testid="child-input" type="text" />
                            </Drawer.Popup>
                          </Drawer.Viewport>
                        </Drawer.Portal>
                      </Drawer.VirtualKeyboardProvider>
                    </Drawer.Root>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('child-input').focus()
        expect(
          screen.getByTestId('child-viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('works identically with modal={true} drawers', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup>
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        screen.getByTestId('input').focus()
        expect(
          screen.getByTestId('viewport').style.getPropertyValue('--drawer-keyboard-inset'),
        ).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })
  })

  describe('context and touch tracking', () => {
    it('exposes touch handlers via useDrawerVirtualKeyboardContext', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Probe />
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(typeof ctx?.onTouchStart).toBe('function')
      expect(typeof ctx?.onTouchMove).toBe('function')
      expect(typeof ctx?.onTouchEnd).toBe('function')
      expect(typeof ctx?.onTouchCancel).toBe('function')
    })

    it('returns undefined from useDrawerVirtualKeyboardContext outside provider', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined =
        {} as DrawerVirtualKeyboardContextValue

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => <Probe />)
      expect(ctx).toBeUndefined()
    })

    it('handles onTouchStart with empty touches safely', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Probe />
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(() => ctx!.onTouchStart(createTouchEvent('touchstart', []))).not.toThrow()
    })

    it('handles onTouchMove before onTouchStart safely', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Probe />
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(() =>
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 50, clientY: 50 }])),
      ).not.toThrow()
    })

    it('handles touchmove below and above tap move threshold on X and Y axes', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Probe />
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(() => {
        ctx!.onTouchStart(createTouchEvent('touchstart', [{ clientX: 100, clientY: 100 }]))
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 105, clientY: 105 }]))
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 120, clientY: 105 }]))
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 125, clientY: 125 }]))
        ctx!.onTouchEnd(createTouchEvent('touchend', []))
      }).not.toThrow()
    })

    it('handles onTouchCancel resetting touch tracking cleanly', () => {
      let ctx: DrawerVirtualKeyboardContextValue | undefined

      function Probe() {
        ctx = useDrawerVirtualKeyboardContext()
        return null
      }

      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Probe />
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(() => {
        ctx!.onTouchStart(createTouchEvent('touchstart', [{ clientX: 100, clientY: 100 }]))
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 100, clientY: 130 }]))
        ctx!.onTouchCancel()
        ctx!.onTouchMove(createTouchEvent('touchmove', [{ clientX: 100, clientY: 150 }]))
      }).not.toThrow()
    })

    it('integrates with Drawer.Viewport touch lifecycle without breaking touch events', () => {
      const inner = mockWindowInnerHeight(800)
      const vv = mockVisualViewport(500)

      try {
        render(() => (
          <Drawer.Root open modal={false}>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Portal>
                <Drawer.Viewport data-testid="viewport">
                  <Drawer.Popup data-testid="popup">
                    <input data-testid="input" type="text" />
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        ))

        const viewport = screen.getByTestId('viewport')
        const input = screen.getByTestId('input')

        viewport.dispatchEvent(createTouchEvent('touchstart', [{ clientX: 100, clientY: 100 }]))
        document.dispatchEvent(createTouchEvent('touchmove', [{ clientX: 100, clientY: 104 }]))
        viewport.dispatchEvent(createTouchEvent('touchend', []))

        input.focus()
        expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
      } finally {
        vv.restore()
        inner.restore()
      }
    })

    it('renders children directly without adding an extra wrapper element', () => {
      const { container } = render(() => (
        <Drawer.Root open={false}>
          <Drawer.VirtualKeyboardProvider>
            <section data-testid="direct-child">Direct</section>
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      expect(container.firstElementChild).toBe(screen.getByTestId('direct-child'))
    })
  })
})
