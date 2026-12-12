import { createRoot, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../reasons'

import { createDetachedOverlayRoot } from './root-state'

function setupControlledRoot(options?: {
  initialOpen?: boolean
  onOpenChange?: (
    nextOpen: boolean,
    details: { cancel: () => void; preventUnmountOnClose: () => void; reason: string },
    setOpen: (v: boolean) => void,
  ) => void
  onOpenChangeComplete?: (open: boolean) => void
}) {
  const [open, setOpenSignal] = createSignal(options?.initialOpen ?? false)
  const onOpenWillCommit = vi.fn<(nextOpen: boolean, details: { reason: string }) => void>()
  const onOpenCommitted =
    vi.fn<(nextOpen: boolean, details: { reason: string }, wasOpen: boolean) => void>()
  const onOpenChangeComplete = vi.fn<(nextOpen: boolean) => void>(options?.onOpenChangeComplete)

  let actions: { close: () => void; unmount: () => void } | undefined
  let controller!: ReturnType<typeof createDetachedOverlayRoot>
  let dispose!: () => void

  createRoot((d) => {
    dispose = d
    controller = createDetachedOverlayRoot({
      open,
      defaultOpen: () => false,
      triggerId: () => undefined,
      defaultTriggerId: () => undefined,
      handle: () => undefined,
      actionsRef: () => (a) => {
        actions = a
      },
      onOpenChange: (nextOpen, details) => {
        options?.onOpenChange?.(
          nextOpen,
          details as unknown as {
            cancel: () => void
            preventUnmountOnClose: () => void
            reason: string
          },
          setOpenSignal,
        )
      },
      onOpenChangeComplete,
      onOpenWillCommit,
      onOpenCommitted,
    })
  })

  return {
    open,
    setOpenSignal,
    controller,
    onOpenWillCommit,
    onOpenCommitted,
    onOpenChangeComplete,
    getActions: () => actions,
    dispose,
  }
}

describe('createDetachedOverlayRoot controlled commit contract', () => {
  it('commits immediately with request reason when controlled owner accepts synchronously', () => {
    const ctx = setupControlledRoot({
      onOpenChange: (nextOpen, _details, setControlled) => setControlled(nextOpen),
    })

    ctx.controller.setOpen(true, ctx.controller.createEventDetails(REASONS.triggerHover))
    flush()

    expect(ctx.controller.open()).toBe(true)
    expect(ctx.controller.lastOpenChangeReason()).toBe(REASONS.triggerHover)
    expect(ctx.onOpenWillCommit).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: REASONS.triggerHover }),
      false,
    )
    ctx.dispose()
  })

  it('does not invoke onOpenWillCommit, clear unmountPrevented, or commit when controlled owner refuses', () => {
    const ctx = setupControlledRoot({
      initialOpen: true,
      onOpenChange: () => {
        // Refuse open/close requests.
      },
    })

    // First test refusal of a close request.
    ctx.controller.setOpen(false, ctx.controller.createEventDetails(REASONS.escapeKey))
    flush()

    expect(ctx.controller.open()).toBe(true)
    expect(ctx.controller.lastOpenChangeReason()).toBeUndefined()
    expect(ctx.onOpenWillCommit).not.toHaveBeenCalled()
    expect(ctx.onOpenCommitted).not.toHaveBeenCalled()
    ctx.dispose()
  })

  it('does not commit when onOpenChange calls details.cancel()', () => {
    const ctx = setupControlledRoot({
      onOpenChange: (nextOpen, details, setControlled) => {
        details.cancel()
        setControlled(nextOpen)
      },
    })

    ctx.controller.setOpen(true, ctx.controller.createEventDetails(REASONS.triggerHover))
    // Even if owner erroneously flipped open after cancel(), the canceled request itself
    // did not commit with triggerHover metadata.
    expect(ctx.controller.lastOpenChangeReason()).toBeUndefined()
    expect(ctx.onOpenCommitted).not.toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: REASONS.triggerHover }),
      false,
    )
    ctx.dispose()
  })

  it('handles delayed async acceptance as an observed external transition without stale hover metadata', async () => {
    const ctx = setupControlledRoot({
      onOpenChange: (nextOpen, _details, setControlled) => {
        queueMicrotask(() => setControlled(nextOpen))
      },
    })

    ctx.controller.setOpen(true, ctx.controller.createEventDetails(REASONS.triggerHover))
    flush()

    // Synchronously: not committed yet.
    expect(ctx.controller.open()).toBe(false)
    expect(ctx.onOpenWillCommit).not.toHaveBeenCalled()
    expect(ctx.onOpenCommitted).not.toHaveBeenCalled()

    await Promise.resolve()
    flush()

    // Once open changes asynchronously, observed transition commits with REASONS.none (not stale hover).
    expect(ctx.controller.open()).toBe(true)
    expect(ctx.controller.lastOpenChangeReason()).toBeUndefined()
    expect(ctx.onOpenWillCommit).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: REASONS.none }),
      false,
    )
    ctx.dispose()
  })

  it('prevents a refused request from contaminating a subsequent competing accepted request', () => {
    let acceptNext = false
    const ctx = setupControlledRoot({
      onOpenChange: (nextOpen, _details, setControlled) => {
        if (acceptNext) {
          setControlled(nextOpen)
        }
      },
    })

    // Refused hover request.
    ctx.controller.setOpen(true, ctx.controller.createEventDetails(REASONS.triggerHover))
    flush()
    expect(ctx.onOpenCommitted).not.toHaveBeenCalled()

    // Competing press request is accepted.
    acceptNext = true
    ctx.controller.setOpen(true, ctx.controller.createEventDetails(REASONS.triggerPress))
    flush()

    expect(ctx.controller.open()).toBe(true)
    expect(ctx.controller.lastOpenChangeReason()).toBe(REASONS.triggerPress)
    expect(ctx.onOpenCommitted).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: REASONS.triggerPress }),
      false,
    )
    ctx.dispose()
  })

  it('reconciles externally driven controlled open changes cleanly', () => {
    const ctx = setupControlledRoot({ initialOpen: false })

    ctx.setOpenSignal(true)
    flush()

    expect(ctx.controller.open()).toBe(true)
    expect(ctx.controller.lastOpenChangeReason()).toBeUndefined()
    expect(ctx.onOpenWillCommit).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenCommitted).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: REASONS.none }),
      false,
    )

    ctx.setOpenSignal(false)
    flush()

    expect(ctx.controller.open()).toBe(false)
    expect(ctx.onOpenCommitted).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: REASONS.none }),
      true,
    )
    ctx.dispose()
  })

  it('establishes unmountPrevented before synchronous transition completion on controlled close and emits completion once after actions.unmount()', () => {
    const ctx = setupControlledRoot({
      initialOpen: true,
      onOpenChange: (nextOpen, details, setControlled) => {
        if (!nextOpen) {
          details.preventUnmountOnClose()
        }
        setControlled(nextOpen)
      },
    })
    flush()
    ctx.onOpenChangeComplete.mockClear()

    // Synchronously accepted controlled close with preventUnmountOnClose() while Web Animations
    // is unavailable (happy-dom): must keep mounted=true and must not emit completion prematurely.
    ctx.controller.setOpen(false, ctx.controller.createEventDetails(REASONS.escapeKey))
    flush()

    expect(ctx.controller.open()).toBe(false)
    expect(ctx.controller.mounted()).toBe(true)
    expect(ctx.onOpenChangeComplete).not.toHaveBeenCalled()

    // Calling actions.unmount() unmounts and emits completion(false) exactly once.
    ctx.getActions()?.unmount()
    flush()

    expect(ctx.controller.mounted()).toBe(false)
    expect(ctx.onOpenChangeComplete).toHaveBeenCalledTimes(1)
    expect(ctx.onOpenChangeComplete).toHaveBeenCalledWith(false)
    ctx.dispose()
  })
})
