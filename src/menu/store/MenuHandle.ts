import { OverlayHandle } from '../../internals/overlay/handle'
import type {
  OverlayHandleRootAdapter,
  OverlayHandleTriggerEntry,
} from '../../internals/overlay/handle'

import type { MenuRootContextValue } from '../root/MenuRootContext'

export type MenuHandleTriggerEntry<Payload = unknown> = OverlayHandleTriggerEntry<Payload>

export type MenuHandleRootAdapter<Payload = unknown> = OverlayHandleRootAdapter<
  MenuRootContextValue<Payload>,
  Payload
>

/**
 * A handle to control a menu imperatively and to associate detached triggers with it.
 * Create one with `Menu.createHandle()` and pass it to the `handle` prop of `<Menu.Root>`
 * and any `<Menu.Trigger>` rendered outside of it.
 */
export class MenuHandle<Payload = unknown> extends OverlayHandle<
  MenuRootContextValue<Payload>,
  Payload
> {}

/**
 * Creates a new handle to connect a `Menu.Root` with detached `Menu.Trigger` components.
 */
export function createMenuHandle<Payload = unknown>(): MenuHandle<Payload> {
  return new MenuHandle<Payload>()
}
