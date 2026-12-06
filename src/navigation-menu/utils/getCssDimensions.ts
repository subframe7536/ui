import { isHTMLElement } from '../../internals/overlay/dom'

export function getCssDimensions(element: Element): { width: number; height: number } {
  const win = element.ownerDocument.defaultView ?? window
  const css = win.getComputedStyle(element)
  // In testing environments, the `width` and `height` properties can be empty
  // strings for SVG elements, returning NaN. Fallback to `0` in this case.
  let width = Number.parseFloat(css.width) || 0
  let height = Number.parseFloat(css.height) || 0
  const hasOffset = isHTMLElement(element)
  const offsetWidth = hasOffset ? element.offsetWidth : width
  const offsetHeight = hasOffset ? element.offsetHeight : height
  const shouldFallback = Math.round(width) !== offsetWidth || Math.round(height) !== offsetHeight

  if (shouldFallback) {
    width = offsetWidth
    height = offsetHeight
  }

  return {
    width,
    height,
  }
}
