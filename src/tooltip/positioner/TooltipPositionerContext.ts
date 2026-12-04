import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface TooltipPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  arrowRef: (node: HTMLElement | undefined) => void
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
}

const [TooltipPositionerProvider, , useOptionalTooltipPositionerContext] =
  createContextProvider<TooltipPositionerContextValue>('TooltipPositioner')

export { TooltipPositionerProvider }

export function useTooltipPositionerContext(): TooltipPositionerContextValue {
  const ctx = useOptionalTooltipPositionerContext()
  if (!ctx) {
    throw new Error(
      'Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.',
    )
  }
  return ctx
}
