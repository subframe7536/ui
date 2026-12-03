import type { Accessor } from 'solid-js'
import { createSignal } from 'solid-js'

import type { DialogContextValue } from '../root/DialogRootContext'

export interface DialogHandleTriggerEntry<Payload = unknown> {
  id: string
  element: Accessor<HTMLElement | undefined>
  payload: Accessor<Payload | undefined>
}

export interface DialogHandleRootAdapter<Payload = unknown> {
  context: DialogContextValue<Payload>
  openByTrigger: (triggerId: string | null) => void
  openWithPayload: (payload: Payload) => void
  close: () => void
}

/**
 * Controls a Dialog imperatively and associates detached `Dialog.Trigger` components with a
 * `Dialog.Root`. Create one with `Dialog.createHandle()` and pass it to the `handle` prop of the
 * root and of any triggers rendered outside of it.
 */
export class DialogHandle<Payload = unknown> {
  private readonly roots: Array<DialogHandleRootAdapter<Payload>> = []
  private readonly triggers = new Map<string, DialogHandleTriggerEntry<Payload>>()
  private readonly activeRootSignal = createSignal<DialogHandleRootAdapter<Payload> | undefined>(
    undefined,
  )

  /**
   * @internal
   */
  get activeRoot(): Accessor<DialogHandleRootAdapter<Payload> | undefined> {
    return this.activeRootSignal[0]
  }

  /**
   * @internal
   */
  attachRoot(adapter: DialogHandleRootAdapter<Payload>): () => void {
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
  registerRootSync(adapter: DialogHandleRootAdapter<Payload>): void {
    if (!this.roots.includes(adapter)) {
      this.roots.push(adapter)
    }
  }

  /**
   * @internal
   */
  registerTrigger(entry: DialogHandleTriggerEntry<Payload>): () => void {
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
  getTrigger(triggerId: string): DialogHandleTriggerEntry<Payload> | undefined {
    return this.triggers.get(triggerId)
  }

  /**
   * Opens the dialog, optionally associating it with a trigger.
   */
  open(triggerId: string | null): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.openByTrigger(triggerId)
  }

  /**
   * Opens the dialog with the given payload, without associating it with any trigger.
   */
  openWithPayload(payload: Payload): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.openWithPayload(payload)
  }

  /**
   * Closes the dialog.
   */
  close(): void {
    const root = this.roots.at(-1)
    if (!root) {
      return
    }
    root.close()
  }

  /**
   * Whether the dialog is currently open. Returns `false` while no root is attached to the handle.
   */
  get isOpen(): boolean {
    const root = this.activeRootSignal[0]() ?? this.roots.at(-1)
    return root ? root.context.open() : false
  }
}

/**
 * Creates a new handle to connect a `Dialog.Root` with detached `Dialog.Trigger` components.
 */
export function createDialogHandle<Payload = unknown>(): DialogHandle<Payload> {
  return new DialogHandle<Payload>()
}
