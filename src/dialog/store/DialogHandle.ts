import { OverlayHandle } from '../../internals/overlay/handle'
import type {
  OverlayHandleRootAdapter,
  OverlayHandleTriggerEntry,
} from '../../internals/overlay/handle'

import type { DialogContextValue } from '../root/DialogRootContext'

export type DialogHandleTriggerEntry<Payload = unknown> = OverlayHandleTriggerEntry<Payload>

export type DialogHandleRootAdapter<Payload = unknown> = OverlayHandleRootAdapter<
  DialogContextValue<Payload>,
  Payload
>

/**
 * Controls a Dialog imperatively and associates detached `Dialog.Trigger` components with a
 * `Dialog.Root`. Create one with `Dialog.createHandle()` and pass it to the `handle` prop of the
 * root and of any triggers rendered outside of it.
 */
export class DialogHandle<Payload = unknown> extends OverlayHandle<
  DialogContextValue<Payload>,
  Payload
> {}

/**
 * Creates a new handle to connect a `Dialog.Root` with detached `Dialog.Trigger` components.
 */
export function createDialogHandle<Payload = unknown>(): DialogHandle<Payload> {
  return new DialogHandle<Payload>()
}
