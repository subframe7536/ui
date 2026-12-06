import { getOwner, onCleanup } from 'solid-js'

export interface CreatePressAndHoldOptions {
  /**
   * Callback executed immediately on press and on every repeat tick while held.
   */
  onStep: () => void
  /**
   * Delay in milliseconds before auto-repeat begins.
   * @default 400
   */
  initialDelayMs?: number
  /**
   * Interval in milliseconds between repeated ticks.
   * @default 60
   */
  repeatIntervalMs?: number
  /**
   * Optional predicate checked before starting and before every tick.
   */
  isDisabled?: () => boolean
}

export interface PressAndHoldController {
  start: (event?: PointerEvent | MouseEvent) => void
  stop: () => void
  isActive: () => boolean
}

/**
 * Auto-repeating pointer hold controller for stepper buttons (`NumberField`) and scroll controls.
 */
export function createPressAndHold(options: CreatePressAndHoldOptions): PressAndHoldController {
  const initialDelayMs = options.initialDelayMs ?? 400
  const repeatIntervalMs = options.repeatIntervalMs ?? 60

  let delayTimer: ReturnType<typeof setTimeout> | undefined
  let repeatTimer: ReturnType<typeof setInterval> | undefined
  let active = false
  let attachedWindow: Window | undefined

  const handleGlobalRelease = (): void => {
    stop()
  }

  function detachGlobalListeners(): void {
    if (!attachedWindow) {
      return
    }
    attachedWindow.removeEventListener('pointerup', handleGlobalRelease, true)
    attachedWindow.removeEventListener('pointercancel', handleGlobalRelease, true)
    attachedWindow.removeEventListener('mouseup', handleGlobalRelease, true)
    attachedWindow.removeEventListener('blur', handleGlobalRelease)
    attachedWindow = undefined
  }

  function stop(): void {
    active = false
    if (delayTimer !== undefined) {
      clearTimeout(delayTimer)
      delayTimer = undefined
    }
    if (repeatTimer !== undefined) {
      clearInterval(repeatTimer)
      repeatTimer = undefined
    }
    detachGlobalListeners()
  }

  function start(event?: PointerEvent | MouseEvent): void {
    if (event && event.button !== 0) {
      return
    }
    if (options.isDisabled?.()) {
      return
    }

    stop()
    active = true

    const win =
      (event?.view as Window | null | undefined) ??
      (typeof window !== 'undefined' ? window : undefined)
    if (win) {
      attachedWindow = win
      win.addEventListener('pointerup', handleGlobalRelease, true)
      win.addEventListener('pointercancel', handleGlobalRelease, true)
      win.addEventListener('mouseup', handleGlobalRelease, true)
      win.addEventListener('blur', handleGlobalRelease)
    }

    options.onStep()
    if (!active || options.isDisabled?.()) {
      stop()
      return
    }

    delayTimer = setTimeout(() => {
      delayTimer = undefined
      if (!active || options.isDisabled?.()) {
        stop()
        return
      }
      options.onStep()
      if (!active || options.isDisabled?.()) {
        stop()
        return
      }
      repeatTimer = setInterval(() => {
        if (!active || options.isDisabled?.()) {
          stop()
          return
        }
        options.onStep()
      }, repeatIntervalMs)
    }, initialDelayMs)
  }

  if (getOwner()) {
    onCleanup(stop)
  }

  return {
    start,
    stop,
    isActive: () => active,
  }
}
