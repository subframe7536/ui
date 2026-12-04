export function findRootOwnerId(node: Node | null): string | undefined {
  let current: Node | null = node
  while (current) {
    if (current instanceof HTMLElement && current.hasAttribute('data-rootownerid')) {
      return current.getAttribute('data-rootownerid') ?? undefined
    }
    if (current instanceof ShadowRoot) {
      current = current.host
    } else {
      current = current.parentNode
    }
  }
  return undefined
}
