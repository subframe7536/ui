import { createChangeEventDetails } from '../../internals/event-details'
import type { ReasonToEvent } from '../../internals/event-details'

import type {
  PreviewCardRootChangeEventDetails,
  PreviewCardRootChangeEventReason,
} from '../root/PreviewCardRootContext'

export type InternalPreviewCardEventDetails = PreviewCardRootChangeEventDetails & {
  readonly isUnmountPrevented: () => boolean
}

export function createPreviewCardChangeEventDetails<R extends PreviewCardRootChangeEventReason>(
  reason: R,
  event?: ReasonToEvent<R>,
  trigger?: Element,
): InternalPreviewCardEventDetails {
  let unmountPrevented = false
  const base = createChangeEventDetails(reason, event, trigger, {
    preventUnmountOnClose() {
      unmountPrevented = true
    },
    isUnmountPrevented() {
      return unmountPrevented
    },
  })
  return base as unknown as InternalPreviewCardEventDetails
}
