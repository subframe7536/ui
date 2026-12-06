import { createTimeout } from '../../internals/timeout-manager'
import type { TimeoutController } from '../../internals/timeout-manager'

export interface TimerInfo {
  timeout?: TimeoutController | undefined
  /** Timestamp of the last time the timeout started running. */
  start: number
  /** Full timeout duration, used to restart a timer that elapsed while throttled. */
  delay: number
  /** Time left before the toast auto-dismisses, excluding any paused time. */
  remaining: number
  callback: () => void
}

export interface CreateToastTimerPoolOptions {
  isExpandedOrOutOfFocusNow: () => boolean
}

export interface ToastTimerPool {
  hasTimer: (id: string) => boolean
  scheduleTimer: (id: string, delay: number, callback: () => void) => void
  pauseTimers: () => void
  resumeTimers: () => void
  clearTimer: (id: string) => void
  clearTimers: () => void
  dispose: () => void
}

/**
 * Manages auto-dismiss timers for active toasts with pause/resume accounting.
 */
export function createToastTimerPool(options: CreateToastTimerPoolOptions): ToastTimerPool {
  const timers = new Map<string, TimerInfo>()
  let areTimersPaused = false
  let areTimersSuspended = false

  function resetPausedStateIfNoTimersRemain() {
    if (timers.size === 0) {
      areTimersPaused = false
    }
  }

  function handleTimerFired(id: string) {
    timers.delete(id)
    resetPausedStateIfNoTimersRemain()
  }

  function stopTimers() {
    timers.forEach((timer) => {
      if (timer.timeout?.isStarted()) {
        timer.timeout.clear()
        timer.remaining = Math.max(timer.remaining - (Date.now() - timer.start), 0)
      }
    })
  }

  function startTimers() {
    timers.forEach((timer, id) => {
      timer.remaining = timer.remaining > 0 ? timer.remaining : timer.delay
      timer.timeout ??= createTimeout()
      timer.timeout.start(timer.remaining, () => {
        handleTimerFired(id)
        timer.callback()
      })
      timer.start = Date.now()
    })
  }

  function pauseTimers() {
    if (areTimersPaused) {
      return
    }
    areTimersPaused = true
    stopTimers()
  }

  function resumeTimers() {
    if (!areTimersPaused) {
      return
    }
    areTimersPaused = false
    if (!areTimersSuspended) {
      startTimers()
    }
  }

  function clearTimers() {
    timers.forEach((timer) => {
      timer.timeout?.clear()
    })
    timers.clear()
    areTimersPaused = false
  }

  function clearTimer(id: string) {
    const timer = timers.get(id)
    timer?.timeout?.clear()
    timers.delete(id)
    resetPausedStateIfNoTimersRemain()
  }

  function scheduleTimer(id: string, delay: number, callback: () => void) {
    const start = Date.now()
    const shouldStartActive = !areTimersSuspended && !options.isExpandedOrOutOfFocusNow()
    const currentTimeout = shouldStartActive ? createTimeout() : undefined

    currentTimeout?.start(delay, () => {
      handleTimerFired(id)
      callback()
    })

    timers.set(id, {
      timeout: currentTimeout,
      start,
      delay,
      remaining: delay,
      callback,
    })
  }

  function dispose() {
    areTimersSuspended = true
    stopTimers()
    clearTimers()
  }

  return {
    hasTimer: (id) => timers.has(id),
    scheduleTimer,
    pauseTimers,
    resumeTimers,
    clearTimer,
    clearTimers,
    dispose,
  }
}
