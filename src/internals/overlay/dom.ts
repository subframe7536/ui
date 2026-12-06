export function isNode(value: unknown): value is Node {
  return Boolean(value) && typeof (value as Node).nodeType === 'number'
}

export function isElement(value: unknown): value is Element {
  return isNode(value) && value.nodeType === 1
}

export function isHTMLElement(value: unknown): value is HTMLElement {
  return (
    isElement(value) &&
    value.namespaceURI === 'http://www.w3.org/1999/xhtml' &&
    typeof (value as HTMLElement).focus === 'function'
  )
}

export function isPointerEvent(value: unknown): value is PointerEvent {
  return (
    isNode((value as Event | undefined)?.target) &&
    typeof (value as PointerEvent).pointerId === 'number' &&
    typeof (value as PointerEvent).pointerType === 'string'
  )
}

function getComposedParent(node: Node): Node | null {
  if (isElement(node) && node.assignedSlot) {
    return node.assignedSlot
  }

  if (node.parentNode) {
    return node.parentNode
  }

  const root = node.getRootNode()
  return root.nodeType === 11 && 'host' in root ? (root as ShadowRoot).host : null
}

export function containsComposed(container: Element, target: Node): boolean {
  if (container === target || container.contains(target)) {
    return true
  }
  if (container.getRootNode() === target.getRootNode()) {
    return false
  }

  const visited = new Set<Node>()
  let current: Node | null = target
  while (current && !visited.has(current)) {
    if (current === container) {
      return true
    }
    visited.add(current)
    current = getComposedParent(current)
  }

  return false
}

export function getActiveElement(ownerDocument: Document): Element | null {
  let activeElement = ownerDocument.activeElement
  while (activeElement?.shadowRoot?.activeElement) {
    activeElement = activeElement.shadowRoot.activeElement
  }
  return activeElement
}

export function getComposedElementAncestors(element: Element): Array<Element> {
  const ancestors: Array<Element> = []
  const visited = new Set<Node>()
  let current: Node | null = element
  while (current && !visited.has(current)) {
    visited.add(current)
    if (isElement(current)) {
      ancestors.push(current)
    }
    current = getComposedParent(current)
  }
  return ancestors
}

export function getComposedElementChildren(element: Element): Array<Element> {
  if (element.localName === 'slot') {
    const assigned = (element as HTMLSlotElement).assignedElements({ flatten: true })
    if (assigned.length > 0) {
      return assigned
    }
  }

  return Array.from(element.shadowRoot?.children ?? element.children)
}

export function getComposedElementDescendants(container: Element): Array<Element> {
  const descendants: Array<Element> = []
  const visited = new Set<Element>()

  const walk = (element: Element): void => {
    for (const child of getComposedElementChildren(element)) {
      if (visited.has(child)) {
        continue
      }
      visited.add(child)
      descendants.push(child)
      walk(child)
    }
  }

  walk(container)
  return descendants
}
