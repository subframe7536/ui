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

export const [ToastPositionerContext, useToastPositionerContext] =
  createContextProvider<ToastPositionerContextValue>('ToastPositioner', {
    missingMessage:
      'Base UI: ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>.',
  })
