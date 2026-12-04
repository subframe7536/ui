import { OverlayHandle } from '../../internals/overlay/handle'
import type {
  OverlayHandleRootAdapter,
  OverlayHandleTriggerEntry,
} from '../../internals/overlay/handle'

import type { TooltipContextValue } from '../root/TooltipRootContext'

export type TooltipHandleTriggerEntry<Payload = unknown> = OverlayHandleTriggerEntry<Payload>

export type TooltipHandleRootAdapter<Payload = unknown> = OverlayHandleRootAdapter<
  TooltipContextValue<Payload>,
  Payload
>

/**
 * Controls a Tooltip imperatively and associates detached `Tooltip.Trigger` components with a
 * `Tooltip.Root`. Create one with `Tooltip.createHandle()` and pass it to the `handle` prop of the
 * root and of any triggers rendered outside of it.
 *
 * The imperative methods take effect only while a root using this handle is mounted; calls made
 * before a root attaches (or after it unmounts) are ignored.
 */
export class TooltipHandle<Payload = unknown> extends OverlayHandle<
  TooltipContextValue<Payload>,
  Payload
> {}

/**
 * Creates a new handle to connect a `Tooltip.Root` with detached `Tooltip.Trigger` components.
 */
export function createTooltipHandle<Payload = unknown>(): TooltipHandle<Payload> {
  return new TooltipHandle<Payload>()
}
