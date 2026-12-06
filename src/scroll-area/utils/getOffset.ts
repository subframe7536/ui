import { getEventTarget, isWebKitEngine as isWebKit } from '../../internals/overlay/dom'
import { clamp } from '../../internals/utils'
import { SCROLL_EDGE_TOLERANCE_PX } from '../constants'

export { clamp, getEventTarget, isWebKit }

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
