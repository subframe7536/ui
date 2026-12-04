import type { JSX } from '@solidjs/web'

import type { NativeClassValue } from '../../internals/types'
import { SCROLL_EDGE_TOLERANCE_PX } from '../constants'

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max)
}

export function getOffset(
  element: Element | null,
  prop: 'margin' | 'padding',
  axis: 'x' | 'y',
): number {
  if (!element) {
    return 0
  }

  const win = element.ownerDocument?.defaultView ?? window
  const styles = win.getComputedStyle(element)
  const key = `${prop}${axis === 'x' ? 'Inline' : 'Block'}` as const
  const start = Number.parseFloat(styles[`${key}Start`]) || 0

  // Safari misreports `marginInlineEnd` in RTL.
  // Assume symmetrical start/end values on the inline margin axis.
  if (axis === 'x' && prop === 'margin') {
    return start * 2
  }

  const end = Number.parseFloat(styles[`${key}End`]) || 0
  return start + end
}

export function normalizeScrollOffset(value: number, max: number): number {
  if (max <= 0) {
    return 0
  }

  const clamped = clamp(value, 0, max)
  const startDistance = clamped
  const endDistance = max - clamped
  const withinStartTolerance = startDistance <= SCROLL_EDGE_TOLERANCE_PX
  const withinEndTolerance = endDistance <= SCROLL_EDGE_TOLERANCE_PX

  if (withinStartTolerance && withinEndTolerance) {
    return startDistance <= endDistance ? 0 : max
  }

  if (withinStartTolerance) {
    return 0
  }

  if (withinEndTolerance) {
    return max
  }

  return clamped
}

export function containsElement(parent: Element | null, child: Element | null): boolean {
  if (!parent || !child) {
    return false
  }
  const rootNode = child.getRootNode?.()
  if (parent.contains(child)) {
    return true
  }
  if (rootNode && 'host' in rootNode) {
    let next: Node | null = child
    while (next) {
      if (parent === next) {
        return true
      }
      next = (next as HTMLElement).parentNode || (next as ShadowRoot).host || null
    }
  }
  return false
}

export function getEventTarget(event: Event): EventTarget | null {
  if ('composedPath' in event && typeof event.composedPath === 'function') {
    return event.composedPath()[0] ?? event.target
  }
  return event.target
}

export function isWebKit(): boolean {
  if (typeof navigator === 'undefined') {
    return false
  }
  const ua = navigator.userAgent
  return /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua)
}

export function getFiniteAnimations(
  element: Element,
  options?: GetAnimationsOptions,
): Array<Animation> {
  if (typeof element.getAnimations !== 'function') {
    return []
  }
  return element.getAnimations(options).filter((animation) => {
    const timing = animation.effect?.getTiming()
    return (
      timing?.duration !== Number.POSITIVE_INFINITY &&
      timing?.iterations !== Number.POSITIVE_INFINITY
    )
  })
}

export function mergeStyles(
  baseStyle: JSX.CSSProperties,
  userStyle: JSX.CSSProperties | string | undefined,
): JSX.CSSProperties | string {
  if (!userStyle) {
    return baseStyle
  }
  if (typeof userStyle === 'string') {
    const baseStr = Object.entries(baseStyle)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => `${key}: ${String(value)}`)
      .join('; ')
    return baseStr ? `${baseStr}; ${userStyle}` : userStyle
  }
  return { ...baseStyle, ...userStyle }
}

export function mergeClass(baseClass: string, userClass: NativeClassValue): NativeClassValue {
  if (!userClass) {
    return baseClass
  }
  if (typeof userClass === 'string') {
    return `${baseClass} ${userClass}`
  }
  return `${baseClass} ${String(userClass)}`
}
