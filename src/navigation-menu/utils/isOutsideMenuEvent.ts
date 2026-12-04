import { containsComposed, isNode } from '../../internals/overlay/dom'

interface Targets {
  currentTarget: HTMLElement | null
  relatedTarget: EventTarget | null
}

interface Params {
  popupElement: HTMLElement | undefined
  rootElement: HTMLElement | undefined
  descendantContains: (target: Node | null) => boolean
}

export function isOutsideMenuEvent(
  { currentTarget, relatedTarget }: Targets,
  params: Params,
): boolean {
  const { popupElement, rootElement, descendantContains } = params
  const relatedNode = isNode(relatedTarget) ? relatedTarget : null
  const nodeChildrenContains = descendantContains(relatedNode)

  if (!popupElement) {
    return (
      (!rootElement || !relatedNode || !containsComposed(rootElement, relatedNode)) &&
      !nodeChildrenContains
    )
  }

  return (
    (!currentTarget || !containsComposed(popupElement, currentTarget)) &&
    (!relatedNode || !containsComposed(popupElement, relatedNode)) &&
    (!rootElement || !relatedNode || !containsComposed(rootElement, relatedNode)) &&
    !nodeChildrenContains
  )
}
