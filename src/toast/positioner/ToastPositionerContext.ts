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

export const [ToastPositionerProvider, useToastPositionerContext] =
  createContextProvider<ToastPositionerContextValue>('ToastPositioner')
