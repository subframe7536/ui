import type { Placement } from '@floating-ui/dom'

import type { Align, Side } from '../types'

export function resolveFloatingPlacement(placement: Side, align: Align | undefined): Placement {
  const resolved = align ?? 'center'
  return resolved === 'center' ? placement : `${placement}-${resolved}`
}

export function parseFloatingPlacement(placement: string): {
  side: Side
  align: Align
} {
  const [side, align] = placement.split('-') as [Side, Align?]
  return { side, align: align ?? 'center' }
}
