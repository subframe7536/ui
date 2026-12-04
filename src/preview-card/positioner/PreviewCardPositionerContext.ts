import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface PreviewCardPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  arrowRef: (node: HTMLElement | undefined) => void
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
}

const [PreviewCardPositionerProvider, , useOptionalPreviewCardPositionerContext] =
  createContextProvider<PreviewCardPositionerContextValue>('PreviewCardPositioner')

export { PreviewCardPositionerProvider }

export function usePreviewCardPositionerContext(): PreviewCardPositionerContextValue {
  const ctx = useOptionalPreviewCardPositionerContext()
  if (!ctx) {
    throw new Error(
      'Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.',
    )
  }
  return ctx
}
