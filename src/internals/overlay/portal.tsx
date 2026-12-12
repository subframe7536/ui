import { Portal, isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import {
  createEffect,
  createMemo,
  createRoot,
  createSignal,
  getOwner,
  isHydrating,
  runWithOwner,
  untrack,
} from 'solid-js'
import type { Accessor } from 'solid-js'

import { isNode } from './dom'

export interface OwnedPortalProps {
  container?: Element | ShadowRoot | null | undefined
  ownerNode?: Accessor<Node | null | undefined>
  children: JSX.Element
}

function resolveDocumentBody(doc: Document | null | undefined): HTMLElement | undefined {
  if (!doc || !doc.body) {
    return undefined
  }
  return typeof document === 'undefined' || doc.body !== document.body ? doc.body : undefined
}

/**
 * Renders a Solid `<Portal>` whose default mount target resolves to the owning
 * document's `<body>` (via `ownerNode` when available, or a lightweight comment
 * marker for triggerless overlays rendered inside iframes / secondary documents)
 * rather than unconditionally falling back to the global `document.body`.
 */
export function OwnedPortal(props: OwnedPortalProps): JSX.Element {
  const [markerBody, setMarkerBody] = createSignal<HTMLElement | undefined>(undefined)
  const [markerResolved, setMarkerResolved] = createSignal(false)
  const useMarker = !isServer && typeof document !== 'undefined' && !isHydrating()
  const marker = useMarker ? document.createComment('') : null

  if (marker) {
    createEffect(
      () => [props.container, props.ownerNode?.()] as const,
      ([container, ownerNode]) => {
        if (container || ownerNode?.ownerDocument?.body) {
          setMarkerBody(undefined)
          setMarkerResolved(true)
          return
        }
        const ownerDoc = marker.parentNode?.ownerDocument
        setMarkerBody(resolveDocumentBody(ownerDoc))
        setMarkerResolved(true)
      },
    )
  }

  const mount = createMemo<Element | ShadowRoot | undefined>(() => {
    if (props.container) {
      return props.container
    }
    const ownerDoc = props.ownerNode?.()?.ownerDocument
    if (ownerDoc?.body) {
      return resolveDocumentBody(ownerDoc)
    }
    return markerBody()
  })

  const hasImmediateTarget = untrack(() =>
    Boolean(props.container || props.ownerNode?.()?.ownerDocument?.body),
  )

  if (marker && !hasImmediateTarget) {
    const isReady = createMemo<boolean>(() => {
      if (props.container || props.ownerNode?.()?.ownerDocument?.body) {
        return true
      }
      return markerResolved()
    })

    const owner = getOwner()
    createEffect(isReady, (ready) => {
      if (!ready) {
        return
      }
      let portalMarker: Node | null = null
      const dispose = runWithOwner(owner, () =>
        createRoot((d) => {
          const node = (<Portal mount={mount()}>{props.children}</Portal>) as unknown
          if (isNode(node) && marker.parentNode) {
            portalMarker = node
            marker.parentNode.insertBefore(node, marker)
          }
          return d
        }),
      )
      return () => {
        dispose()
        portalMarker?.parentNode?.removeChild(portalMarker)
      }
    })
  }

  const result: JSX.Element = !marker ? (
    <Portal mount={mount()}>{props.children}</Portal>
  ) : hasImmediateTarget ? (
    [marker, <Portal mount={mount()}>{props.children}</Portal>]
  ) : (
    marker
  )

  return result
}
