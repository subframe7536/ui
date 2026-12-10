import { createContextProvider } from '../../internals/create-context-provider'

import type { RatingItemState } from './RatingItem'

export interface RatingItemContextValue {
  state: RatingItemState
}

export const [RatingItemContextProvider, useRatingItemContext] =
  createContextProvider<RatingItemContextValue>('RatingItem')
