import { isServer } from '@solidjs/web'
import type { Accessor } from 'solid-js'
import { createSignal, untrack } from 'solid-js'

export interface OverlayHandleTriggerEntry<Payload = unknown> {
  id: string
  element: Accessor<HTMLElement | undefined>
  payload: Accessor<Payload | undefined>
}

export interface OverlayHandleRootAdapter<
  TContext extends { open: Accessor<boolean> },
  Payload = unknown,
> {
  context: TContext
  openByTrigger: (triggerId: string | null) => void
  openWithPayload: (payload: Payload) => void
  close: () => void
}

/**
 * Shared base handle for detached triggers and imperative overlay control across
 * `Dialog`, `AlertDialog`, `Drawer`, `Popover`, `Tooltip`, `PreviewCard`, and `Menu`.
 *
 * Uses two-phase registration (`registerRootSync` in component body + `attachRoot` inside
 * `createEffect`) so SolidJS 2.0 never throws `REACTIVE_WRITE_IN_OWNED_SCOPE`.
 */
export class OverlayHandle<TContext extends { open: Accessor<boolean> }, Payload = unknown> {
  private readonly roots: Array<OverlayHandleRootAdapter<TContext, Payload>> = []
  private readonly triggers = new Map<string, OverlayHandleTriggerEntry<Payload>>()
  // The handle is created outside components (`createHandle()`), so its signal is intentionally
  // owned by the instance rather than a component scope.
  // oxlint-disable-next-line subf/solid-no-module-scope-reactive-primitive, subf/solid-reactivity
  private readonly activeRootSignal = createSignal<
    OverlayHandleRootAdapter<TContext, Payload> | undefined
  >(undefined)

  /**
   * @internal
   */
  get activeRoot(): Accessor<OverlayHandleRootAdapter<TContext, Payload> | undefined> {
    return this.activeRootSignal[0]
  }

  /**
   * @internal
   */
  attachRoot(adapter: OverlayHandleRootAdapter<TContext, Payload>): () => void {
    if (!this.roots.includes(adapter)) {
      this.roots.push(adapter)
    }
    this.activeRootSignal[1](this.roots.at(-1))

    return () => {
      const idx = this.roots.indexOf(adapter)
      if (idx !== -1) {
        this.roots.splice(idx, 1)
      }
      this.activeRootSignal[1](this.roots.at(-1))
    }
  }

  /**
   * @internal
   */
  registerRootSync(adapter: OverlayHandleRootAdapter<TContext, Payload>): void {
    if (isServer) {
      return
    }
    if (!this.roots.includes(adapter)) {
      this.roots.push(adapter)
    }
  }

  /**
   * @internal
   */
  registerTrigger(entry: OverlayHandleTriggerEntry<Payload>): () => void {
    this.triggers.set(entry.id, entry)
    return () => {
      if (this.triggers.get(entry.id) === entry) {
        this.triggers.delete(entry.id)
      }
    }
  }

  /**
   * @internal
   */
  getTrigger(triggerId: string): OverlayHandleTriggerEntry<Payload> | undefined {
    return this.triggers.get(triggerId)
  }

  /**
   * @internal
   */
  hasMatchingTrigger(predicate: (element: HTMLElement) => boolean): boolean {
    for (const entry of this.triggers.values()) {
      const el = untrack(entry.element)
      if (el && predicate(el)) {
        return true
      }
    }
    return false
  }

  /**
   * Opens the overlay, optionally associating it with a trigger.
   */
  open(triggerId: string | null): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.openByTrigger(triggerId)
  }

  /**
   * Opens the overlay with the given payload, without associating it with any trigger.
   */
  openWithPayload(payload: Payload): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.openWithPayload(payload)
  }

  /**
   * Closes the overlay.
   */
  close(): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.close()
  }

  /**
   * Whether the overlay is currently open. Returns `false` while no root is attached to the handle.
   */
  get isOpen(): boolean {
    const root = this.activeRootSignal[0]() ?? this.roots.at(-1)
    return root ? root.context.open() : false
  }
}
