import type { JSX } from '@solidjs/web'

/**
 * Determines whether a Solid JSX child value represents renderable content.
 */
export function isRenderableNode(node: JSX.Element): boolean {
  if (node === undefined || node === null || typeof node === 'boolean' || node === '') {
    return false
  }
  if (Array.isArray(node)) {
    return node.some(isRenderableNode)
  }
  return true
}
