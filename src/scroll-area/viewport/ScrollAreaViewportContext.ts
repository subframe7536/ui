import { createContextProvider } from '../../internals/create-context-provider'

export interface ScrollAreaViewportContextValue {
  computeThumbPosition: () => void
}

export const [ScrollAreaViewportContextProvider, useScrollAreaViewportContext] =
  createContextProvider<ScrollAreaViewportContextValue>('ScrollAreaViewport')
