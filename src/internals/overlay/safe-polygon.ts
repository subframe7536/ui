import type { Side } from '../types'

export type Point = readonly [x: number, y: number]
export type Polygon = Array<Point>

/**
 * Standard ray-casting point-in-polygon check.
 */
export function isPointInPolygon(point: Point, polygon: ReadonlyArray<Point>): boolean {
  const [x, y] = point
  let inside = false

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const pi = polygon[i]
    const pj = polygon[j]
    if (!pi || !pj) {
      continue
    }
    const [xi, yi] = pi
    const [xj, yj] = pj
    const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi
    if (intersects) {
      inside = !inside
    }
  }

  return inside
}

/**
 * Constructs a safe hover corridor polygon connecting the anchor (or pointer origin) to the
 * floating popup so diagonal mouse travel does not prematurely close hover overlays (`Tooltip`,
 * `PreviewCard`, hover `Popover`, and nested `Menu` submenus).
 */
export function getSafeAreaPolygon(
  side: Side,
  anchorRect: DOMRectReadOnly,
  floatingRect: DOMRectReadOnly,
  pointer?: Point,
  buffer = 2,
): Polygon {
  const originX = pointer ? pointer[0] : anchorRect.left + anchorRect.width / 2
  const originY = pointer ? pointer[1] : anchorRect.top + anchorRect.height / 2

  switch (side) {
    case 'top':
      return [
        [anchorRect.left - buffer, Math.max(originY, anchorRect.top)],
        [floatingRect.left - buffer, floatingRect.bottom + buffer],
        [floatingRect.left - buffer, floatingRect.top - buffer],
        [floatingRect.right + buffer, floatingRect.top - buffer],
        [floatingRect.right + buffer, floatingRect.bottom + buffer],
        [anchorRect.right + buffer, Math.max(originY, anchorRect.top)],
      ]
    case 'right':
      return [
        [Math.min(originX, anchorRect.right), anchorRect.top - buffer],
        [floatingRect.left - buffer, floatingRect.top - buffer],
        [floatingRect.right + buffer, floatingRect.top - buffer],
        [floatingRect.right + buffer, floatingRect.bottom + buffer],
        [floatingRect.left - buffer, floatingRect.bottom + buffer],
        [Math.min(originX, anchorRect.right), anchorRect.bottom + buffer],
      ]
    case 'bottom':
      return [
        [anchorRect.left - buffer, Math.min(originY, anchorRect.bottom)],
        [floatingRect.left - buffer, floatingRect.top - buffer],
        [floatingRect.left - buffer, floatingRect.bottom + buffer],
        [floatingRect.right + buffer, floatingRect.bottom + buffer],
        [floatingRect.right + buffer, floatingRect.top - buffer],
        [anchorRect.right + buffer, Math.min(originY, anchorRect.bottom)],
      ]
    case 'left':
      return [
        [Math.max(originX, anchorRect.left), anchorRect.top - buffer],
        [floatingRect.right + buffer, floatingRect.top - buffer],
        [floatingRect.left - buffer, floatingRect.top - buffer],
        [floatingRect.left - buffer, floatingRect.bottom + buffer],
        [floatingRect.right + buffer, floatingRect.bottom + buffer],
        [Math.max(originX, anchorRect.left), anchorRect.bottom + buffer],
      ]
  }
}

/**
 * Returns `true` when the pointer coordinate lies within the safe corridor between `anchorEl` and
 * `floatingEl` on the given `side`.
 */
export function isPointerInSafeArea(
  pointer: { clientX: number; clientY: number },
  side: Side,
  anchorEl: Element,
  floatingEl: Element,
  originPointer?: Point,
  buffer = 2,
): boolean {
  const polygon = getSafeAreaPolygon(
    side,
    anchorEl.getBoundingClientRect(),
    floatingEl.getBoundingClientRect(),
    originPointer,
    buffer,
  )
  return isPointInPolygon([pointer.clientX, pointer.clientY], polygon)
}
