import { createChangeEventDetails } from '../../internals/event-details'
import type { ReasonToEvent } from '../../internals/event-details'

import type {
  TooltipRootChangeEventDetails,
  TooltipRootChangeEventReason,
} from '../root/TooltipRootContext'

export type InternalTooltipEventDetails = TooltipRootChangeEventDetails & {
  readonly isUnmountPrevented: () => boolean
}

export function createTooltipChangeEventDetails<R extends TooltipRootChangeEventReason>(
  reason: R,
  event?: ReasonToEvent<R>,
  trigger?: Element,
): InternalTooltipEventDetails {
  let unmountPrevented = false
  const base = createChangeEventDetails(reason, event, trigger, {
    preventUnmountOnClose() {
      unmountPrevented = true
    },
    isUnmountPrevented() {
      return unmountPrevented
    },
  })
  return base as unknown as InternalTooltipEventDetails
}
