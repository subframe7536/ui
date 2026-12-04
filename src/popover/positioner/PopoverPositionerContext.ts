import type { JSX } from '@solidjs/web'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { Align, Side } from '../../internals/types'

export interface PopoverPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
  setArrowElement: (el: HTMLElement | undefined) => void
}

const [
  PopoverPositionerProvider,
  usePopoverPositionerContext,
  useOptionalPopoverPositionerContext,
] = createContextProvider<PopoverPositionerContextValue>('PopoverPositioner')

export {
  PopoverPositionerProvider,
  useOptionalPopoverPositionerContext,
  usePopoverPositionerContext,
}
