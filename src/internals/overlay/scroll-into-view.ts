export function scrollIntoViewWithin(element: HTMLElement, boundary: HTMLElement): void {
  if (element === boundary || !boundary.contains(element)) {
    return
  }

  for (let container = element.parentElement; container; container = container.parentElement) {
    if (container.scrollHeight > container.clientHeight) {
      const item = element.getBoundingClientRect()
      const viewport = container.getBoundingClientRect()
      const top = viewport.top + container.clientTop
      const bottom = top + container.clientHeight

      if (item.top < top) {
        container.scrollTop += item.top - top
      } else if (item.bottom > bottom) {
        container.scrollTop += item.bottom - bottom
      }
    }
    if (container === boundary) {
      break
    }
  }
}
