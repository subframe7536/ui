import type { Accessor } from 'solid-js'
import { createEffect, createSignal, onCleanup, untrack } from 'solid-js'

export type TransitionStatus = 'starting' | 'idle' | 'ending'

export interface CreateTransitionStatusOptions {
  open: Accessor<boolean>
  onOpenChangeComplete?: (open: boolean) => void
}

export interface TransitionStatusController {
  mounted: Accessor<boolean>
  transitionStatus: Accessor<TransitionStatus>
  dataAttrs: {
    readonly 'data-open'?: string
    readonly 'data-closed'?: string
    readonly 'data-starting-style'?: string
    readonly 'data-ending-style'?: string
  }
  registerElement: (element: HTMLElement) => () => void
}

function getFiniteAnimations(element: HTMLElement): Array<Animation> {
  if (typeof element.getAnimations !== 'function') {
    return []
  }
  return element.getAnimations().filter((animation) => {
    const timing = animation.effect?.getComputedTiming()
    return timing ? Number.isFinite(timing.duration) : true
  })
}

export function createTransitionStatus(
  options: CreateTransitionStatusOptions,
): TransitionStatusController {
  const initialOpen = untrack(options.open)
  const [mounted, setMounted] = createSignal(initialOpen)
  const [transitionStatus, setTransitionStatus] = createSignal<TransitionStatus>('idle')

  const elements = new Set<HTMLElement>()
  let rafId: number | undefined
  let version = 0

  function cancelPendingFrame() {
    if (rafId !== undefined && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId)
      rafId = undefined
    }
  }

  onCleanup(() => {
    version += 1
    cancelPendingFrame()
    elements.clear()
  })

  let hasRun = false
  createEffect(options.open, (isOpen) => {
    if (!hasRun) {
      hasRun = true
      setMounted(isOpen)
      setTransitionStatus('idle')
      return
    }

    version += 1
    const currentVersion = version
    cancelPendingFrame()

    if (isOpen) {
      setMounted(true)
      setTransitionStatus('starting')
      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(() => {
          rafId = undefined
          if (currentVersion !== version) {
            return
          }
          setTransitionStatus('idle')
          options.onOpenChangeComplete?.(true)
        })
      } else {
        setTransitionStatus('idle')
        options.onOpenChangeComplete?.(true)
      }
      return
    }

    if (!untrack(mounted)) {
      setTransitionStatus('idle')
      return
    }

    setTransitionStatus('ending')

    const finishClose = () => {
      if (currentVersion !== version) {
        return
      }
      setMounted(false)
      setTransitionStatus('idle')
      options.onOpenChangeComplete?.(false)
    }

    const supportsWebAnimations = Array.from(elements).some(
      (el) => typeof el.getAnimations === 'function',
    )

    if (!supportsWebAnimations) {
      finishClose()
      return
    }

    const checkExitAnimations = () => {
      if (currentVersion !== version) {
        return
      }

      const animations: Array<Animation> = []
      for (const el of elements) {
        animations.push(...getFiniteAnimations(el))
      }

      if (animations.length === 0) {
        finishClose()
        return
      }

      void Promise.allSettled(animations.map((a) => a.finished)).then(() => {
        finishClose()
      })
    }

    // Wait a frame so Solid flushes `data-ending-style` / `data-closed` to the DOM
    // and CSS transitions start before querying `element.getAnimations()`.
    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(() => {
        rafId = undefined
        checkExitAnimations()
      })
    } else {
      queueMicrotask(checkExitAnimations)
    }
  })

  const dataAttrs: TransitionStatusController['dataAttrs'] = {
    get 'data-open'() {
      return options.open() ? '' : undefined
    },
    get 'data-closed'() {
      return options.open() ? undefined : ''
    },
    get 'data-starting-style'() {
      return transitionStatus() === 'starting' ? '' : undefined
    },
    get 'data-ending-style'() {
      return transitionStatus() === 'ending' ? '' : undefined
    },
  }

  function registerElement(element: HTMLElement): () => void {
    elements.add(element)
    return () => {
      elements.delete(element)
    }
  }

  return {
    mounted,
    transitionStatus,
    dataAttrs,
    registerElement,
  }
}
