import { cleanup, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it } from 'vitest'

import { Drawer } from '../index'

import { useDrawerVirtualKeyboardContext } from './DrawerVirtualKeyboardContext'

afterEach(cleanup)

function mockVisualViewport(height: number) {
  const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'visualViewport')
  const listeners = new Map<string, Set<EventListener>>()

  const visualViewport = {
    height,
    offsetTop: 0,
    scale: 1,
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

  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: innerHeight,
  })

  return () => {
    if (originalDescriptor) {
      Object.defineProperty(window, 'innerHeight', originalDescriptor)
    }
  }
}

describe('<Drawer.VirtualKeyboardProvider />', () => {
  it('sets --drawer-keyboard-inset CSS variable when a keyboard input is focused and visualViewport shrinks', () => {
    const restoreInnerHeight = mockWindowInnerHeight(800)
    const visualViewport = mockVisualViewport(800)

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
      visualViewport.resize(500)

      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

      input.blur()
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')
    } finally {
      visualViewport.restore()
      restoreInnerHeight()
    }
  })

  it('computes --drawer-keyboard-inset accounting for non-zero visualViewport.offsetTop', () => {
    const restoreInnerHeight = mockWindowInnerHeight(800)
    const visualViewport = mockVisualViewport(800)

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

      const viewport = screen.getByTestId('viewport')
      const input = screen.getByTestId('input')

      input.focus()
      visualViewport.scroll(40, 500)

      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('260px')
    } finally {
      visualViewport.restore()
      restoreInnerHeight()
    }
  })

  it('keeps --drawer-keyboard-inset when focus moves directly to another keyboard input', () => {
    const restoreInnerHeight = mockWindowInnerHeight(800)
    const visualViewport = mockVisualViewport(800)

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
      visualViewport.resize(500)
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

      inputA.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: inputB }))
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')
    } finally {
      visualViewport.restore()
      restoreInnerHeight()
    }
  })

  it('ignores small viewport reductions (<= 60px), pinch-zoomed viewports, and non-keyboard inputs', () => {
    const restoreInnerHeight = mockWindowInnerHeight(800)
    const visualViewport = mockVisualViewport(800)

    try {
      render(() => (
        <Drawer.Root open modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <Drawer.Portal>
              <Drawer.Viewport data-testid="viewport">
                <Drawer.Popup>
                  <input data-testid="text-input" type="text" />
                  <input data-testid="date-input" type="date" />
                  <input data-testid="disabled-input" type="text" disabled />
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </Drawer.VirtualKeyboardProvider>
        </Drawer.Root>
      ))

      const viewport = screen.getByTestId('viewport')
      const textInput = screen.getByTestId('text-input')
      const dateInput = screen.getByTestId('date-input')

      // Small reduction <= 60px
      textInput.focus()
      visualViewport.resize(750)
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')

      // Pinch-zoomed
      visualViewport.setScale(1.5)
      visualViewport.resize(500)
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')

      // Reset scale and verify inset activates, then switch to date input
      visualViewport.setScale(1)
      visualViewport.resize(500)
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

      dateInput.focus()
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('0px')
    } finally {
      visualViewport.restore()
      restoreInnerHeight()
    }
  })

  it('removes --drawer-keyboard-inset when drawer closes and exposes touch handlers via context', () => {
    const restoreInnerHeight = mockWindowInnerHeight(800)
    const visualViewport = mockVisualViewport(500)
    const [open, setOpen] = createSignal(true)
    let hasContext = false

    function ContextProbe() {
      const ctx = useDrawerVirtualKeyboardContext()
      hasContext =
        typeof ctx?.onTouchStart === 'function' &&
        typeof ctx?.onTouchMove === 'function' &&
        typeof ctx?.onTouchEnd === 'function' &&
        typeof ctx?.onTouchCancel === 'function'
      return null
    }

    try {
      render(() => (
        <Drawer.Root open={open()} modal={false}>
          <Drawer.VirtualKeyboardProvider>
            <ContextProbe />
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

      expect(hasContext).toBe(true)

      const viewport = screen.getByTestId('viewport')
      const input = screen.getByTestId('input')

      input.focus()
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('300px')

      setOpen(false)
      flush()
      expect(viewport.style.getPropertyValue('--drawer-keyboard-inset')).toBe('')
    } finally {
      visualViewport.restore()
      restoreInnerHeight()
    }
  })
})
