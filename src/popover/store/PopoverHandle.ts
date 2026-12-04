import { OverlayHandle } from '../../internals/overlay/handle'
import type {
  OverlayHandleRootAdapter,
  OverlayHandleTriggerEntry,
} from '../../internals/overlay/handle'

import type { PopoverContextValue } from '../root/PopoverRootContext'

export type PopoverHandleTriggerEntry<Payload = unknown> = OverlayHandleTriggerEntry<Payload>

export type PopoverHandleRootAdapter<Payload = unknown> = OverlayHandleRootAdapter<
  PopoverContextValue<Payload>,
  Payload
>

/**
 * A handle to control a popover imperatively and to associate detached triggers with it.
 * Create one with `Popover.createHandle()` and pass it to the `handle` prop of `<Popover.Root>`
 * and any `<Popover.Trigger>` rendered outside of it.
 */
export class PopoverHandle<Payload = unknown> extends OverlayHandle<
  PopoverContextValue<Payload>,
  Payload
> {}

/**
 * Creates a new handle to connect a `Popover.Root` with detached `Popover.Trigger` components.
 */
export function createPopoverHandle<Payload = unknown>(): PopoverHandle<Payload> {
  return new PopoverHandle<Payload>()
}
