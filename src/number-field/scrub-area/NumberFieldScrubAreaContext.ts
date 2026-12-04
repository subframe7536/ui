import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface NumberFieldScrubAreaContextValue {
  isScrubbing: Accessor<boolean>
  isTouchInput: Accessor<boolean>
  isPointerLockDenied: Accessor<boolean>
  scrubAreaCursorRef: { current: HTMLSpanElement | null }
}

export const [NumberFieldScrubAreaContextProvider, useNumberFieldScrubAreaContext] =
  createContextProvider<NumberFieldScrubAreaContextValue>('NumberFieldScrubArea')
