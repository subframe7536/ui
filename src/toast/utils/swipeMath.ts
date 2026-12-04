export type SwipeDirection = 'up' | 'down' | 'left' | 'right'

const REVERSE_CANCEL_THRESHOLD = 10

export function getDisplacement(direction: SwipeDirection, deltaX: number, deltaY: number): number {
  switch (direction) {
    case 'up':
      return -deltaY
    case 'down':
      return deltaY
    case 'left':
      return -deltaX
    case 'right':
      return deltaX
    default:
      return 0
  }
}

export function applyDirectionalDamping(
  deltaX: number,
  deltaY: number,
  directions: ReadonlyArray<SwipeDirection>,
): { x: number; y: number } {
  const dampAxis = (delta: number, negative: SwipeDirection, positive: SwipeDirection) =>
    (delta < 0 && !directions.includes(negative)) || (delta > 0 && !directions.includes(positive))
      ? Math.sign(delta) * Math.abs(delta) ** 0.5
      : delta

  return {
    x: dampAxis(deltaX, 'left', 'right'),
    y: dampAxis(deltaY, 'up', 'down'),
  }
}

const clampAxis = (pos: number, base: number, move: number) =>
  (move < 0 && pos > base) || (move > 0 && pos < base) ? pos : base

export function updateSwipeCancelBaseline(
  baseline: { x: number; y: number },
  position: { x: number; y: number },
  movement: { x: number; y: number },
): { x: number; y: number } {
  return {
    x: clampAxis(position.x, baseline.x, movement.x),
    y: clampAxis(position.y, baseline.y, movement.y),
  }
}

export function shouldCancelReverseSwipe(
  directions: ReadonlyArray<SwipeDirection>,
  maxDisplacement: number,
  currentDisplacement: number,
): boolean {
  return (
    (!directions.includes('left') || !directions.includes('right')) &&
    (!directions.includes('up') || !directions.includes('down')) &&
    maxDisplacement - currentDisplacement >= REVERSE_CANCEL_THRESHOLD
  )
}

export function getDismissDirection(
  directions: ReadonlyArray<SwipeDirection>,
  deltaX: number,
  deltaY: number,
  threshold: number,
): SwipeDirection | undefined {
  return directions.find((direction) => getDisplacement(direction, deltaX, deltaY) > threshold)
}

/**
 * Extracts the 2D translation and scale from the element's computed `transform` matrix.
 */
export function getElementTransform(
  element: HTMLElement,
  computedStyle?: CSSStyleDeclaration,
): { x: number; y: number; scale: number } {
  const win = element.ownerDocument.defaultView ?? window
  const transform = (computedStyle ?? win.getComputedStyle(element)).transform
  let translateX = 0
  let translateY = 0
  let scale = 1

  if (transform && transform !== 'none') {
    const matrix = transform.match(/matrix(?:3d)?\(([^)]+)\)/)
    if (matrix?.[1]) {
      const values = matrix[1].split(', ').map(Number.parseFloat)
      if (values.length === 6) {
        translateX = values[4] ?? 0
        translateY = values[5] ?? 0
        const a = values[0] ?? 1
        const b = values[1] ?? 0
        scale = Math.sqrt(a * a + b * b)
      } else if (values.length === 16) {
        translateX = values[12] ?? 0
        translateY = values[13] ?? 0
        scale = values[0] ?? 1
      }
    }
  }

  return { x: translateX, y: translateY, scale }
}
