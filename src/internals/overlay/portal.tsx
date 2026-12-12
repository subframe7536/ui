import { Portal, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createMemo, createSignal } from 'solid-js'
import type { Accessor } from 'solid-js'

export interface OwnedPortalProps {
  container?: Element | ShadowRoot | null | undefined
  ownerNode?: Accessor<Node | null | undefined>
  children: JSX.Element
}

/**
 * Renders a Solid `<Portal>` whose default mount target resolves to the owning
 * document's `<body>` (via `ownerNode` when available, or a lightweight comment
 * marker for triggerless overlays rendered inside iframes / secondary documents)
 * rather than unconditionally falling back to the global `document.body`.
 */
export function OwnedPortal(props: OwnedPortalProps): JSX.Element {
  const [markerBody, setMarkerBody] = createSignal<HTMLElement | undefined>(undefined)
  const marker = isServer || typeof document === 'undefined' ? null : document.createComment('')

  if (marker) {
    createEffect(
      () => [props.container, props.ownerNode?.()] as const,
      ([container, ownerNode]) => {
        if (container || ownerNode?.ownerDocument?.body) {
          return
        }
        const ownerDoc = marker.parentNode?.ownerDocument
        if (ownerDoc && ownerDoc !== document && ownerDoc.body) {
          setMarkerBody(ownerDoc.body)
        }
      },
    )
  }

  const mount = createMemo<Element | ShadowRoot | undefined>(() => {
    if (props.container) {
      return props.container
    }
    const ownerBody = props.ownerNode?.()?.ownerDocument?.body
    if (ownerBody && (typeof document === 'undefined' || ownerBody !== document.body)) {
      return ownerBody
    }
    return markerBody()
  })

  return (
    <>
      {marker}
      <Portal mount={mount()}>{props.children}</Portal>
    </>
  )
}
