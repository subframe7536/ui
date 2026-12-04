import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface ToastPositionerContextValue {
  readonly side: Accessor<Side>
  readonly align: Accessor<Align>
  readonly arrowUncentered: Accessor<boolean>
  readonly arrowStyles: Accessor<JSX.CSSProperties>
  readonly setArrowElement: (el: HTMLElement | undefined) => void
}

const [ToastPositionerContext, , useOptionalToastPositionerContext] =
  createContextProvider<ToastPositionerContextValue>('ToastPositioner')

export { ToastPositionerContext }

export function useToastPositionerContext(): ToastPositionerContextValue {
  const context = useOptionalToastPositionerContext()
  if (context === undefined) {
    throw new Error(
      'Base UI: ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>.',
    )
  }
  return context
}
