import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export type ScrollAreaScrollbarOrientation = 'horizontal' | 'vertical'

export interface ScrollAreaScrollbarContextValue {
  orientation: Accessor<ScrollAreaScrollbarOrientation>
}

export const [ScrollAreaScrollbarContextProvider, useScrollAreaScrollbarContext] =
  createContextProvider<ScrollAreaScrollbarContextValue>('ScrollAreaScrollbar')
