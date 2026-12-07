import { OverlayHandle } from '../../internals/overlay/handle'
import type { OverlayHandleRootAdapter } from '../../internals/overlay/handle'
import type {
  PreviewCardContextValue,
  PreviewCardTriggerRegistration,
} from '../root/PreviewCardRootContext'

export type PreviewCardHandleTriggerEntry<Payload = unknown> =
  PreviewCardTriggerRegistration<Payload>

export type PreviewCardHandleRootAdapter<Payload = unknown> = OverlayHandleRootAdapter<
  PreviewCardContextValue<Payload>,
  Payload
>

/**
 * Controls a PreviewCard imperatively and associates detached `PreviewCard.Trigger` components with
 * a `PreviewCard.Root`. Create one with `PreviewCard.createHandle()` and pass it to the `handle`
 * prop of the root and of any triggers rendered outside of it.
 *
 * The imperative methods take effect only while a root using this handle is mounted; calls made
 * before a root attaches (or after it unmounts) are ignored.
 */
export class PreviewCardHandle<Payload = unknown> extends OverlayHandle<
  PreviewCardContextValue<Payload>,
  Payload,
  PreviewCardTriggerRegistration<Payload>
> {}

/**
 * Creates a new handle to connect a `PreviewCard.Root` with detached `PreviewCard.Trigger` components.
 */
export function createPreviewCardHandle<Payload = unknown>(): PreviewCardHandle<Payload> {
  return new PreviewCardHandle<Payload>()
}
