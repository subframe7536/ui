import type { Accessor } from 'solid-js'
import { createEffect, untrack } from 'solid-js'

import { createChangeEventDetails } from '../event-details'
import type { BaseUIChangeEventDetails } from '../event-details'
import { attachEventListener } from '../event-listener'
import { REASONS } from '../reasons'

import { createOutsidePressHandlers } from './outside-press'
import { isInsideOverlayLayer, isTopOverlay, pushOverlayLayer } from './overlay-stack'
import type { OverlayStackEntry } from './overlay-stack'

export type OverlayChangeEventDetails<R extends string = string> = BaseUIChangeEventDetails<R> & {
  /** Prevents the popup from unmounting until the `unmount` action is called. */
  preventUnmountOnClose: () => void
  readonly isUnmountPrevented?: () => boolean
}

/**
 * Creates a cancelable change event details object with `preventUnmountOnClose()` support.
 */
export function createOverlayChangeEventDetails<R extends string>(
  reason: R,
  event?: Event,
  trigger?: Element,
): OverlayChangeEventDetails<R> {
  let unmountPrevented = false
  const details = createChangeEventDetails(reason as never, event as never, trigger, {
    preventUnmountOnClose() {
      unmountPrevented = true
    },
    isUnmountPrevented() {
      return unmountPrevented
    },
  })
  return details as unknown as OverlayChangeEventDetails<R>
}

export interface CreateOverlayDismissalOptions<
  R extends string = string,
  D extends BaseUIChangeEventDetails<R, any> = OverlayChangeEventDetails<R>,
> {
  open: Accessor<boolean>
  enabled?: Accessor<boolean>
  layerEntry: OverlayStackEntry
  /**
   * When provided, automatically registers `layerEntry` on the overlay stack whenever `open()` and
   * `registerLayer()` are truthy. Pass `false` if the caller manages stack registration separately.
   */
  registerLayer?: Accessor<boolean>
  escapeKey?: boolean
  outsidePress?: boolean
  /**
   * Whether document outside-press listeners attach in the capture phase.
   * @default true
   */
  outsidePressCapture?: boolean
  isOutsidePressEnabled?: () => boolean
  isInside?: (target: Node) => boolean
  createDetails?: (
    reason: typeof REASONS.escapeKey | typeof REASONS.outsidePress,
    event: Event,
  ) => D
  onDismiss: (
    reason: typeof REASONS.escapeKey | typeof REASONS.outsidePress,
    event: Event,
    details: D,
  ) => void
}

/**
 * Registers Escape-key and outside-press dismissal handlers (and optionally overlay stack membership)
 * for an open floating overlay.
 */
export function createOverlayDismissal<
  R extends string = string,
  D extends BaseUIChangeEventDetails<R, any> = OverlayChangeEventDetails<R>,
>(options: CreateOverlayDismissalOptions<R, D>): void {
  const {
    open,
    enabled,
    layerEntry,
    registerLayer,
    escapeKey = true,
    outsidePress = true,
    outsidePressCapture = true,
    isOutsidePressEnabled = () => isTopOverlay(layerEntry),
    isInside = (target) => isInsideOverlayLayer(layerEntry, target),
  } = options

  if (registerLayer) {
    createEffect(
      () => [open(), registerLayer()] as const,
      ([isOpen, canRegister]) => {
        if (!isOpen || !canRegister) {
          return
        }
        return untrack(() => pushOverlayLayer(layerEntry))
      },
    )
  }

  createEffect(
    () => [open(), enabled ? enabled() : true] as const,
    ([isOpen, isEnabled]) => {
      if (!isOpen || !isEnabled) {
        return
      }

      const content = untrack(layerEntry.contentElement)
      const trigger = untrack(layerEntry.triggerElement)
      const doc = content?.ownerDocument ?? trigger?.ownerDocument ?? document
      const cleanups: Array<() => void> = []

      const makeDetails = (
        reason: typeof REASONS.escapeKey | typeof REASONS.outsidePress,
        event: Event,
      ): D =>
        options.createDetails
          ? options.createDetails(reason, event)
          : (createOverlayChangeEventDetails(
              reason as R,
              event,
              untrack(layerEntry.triggerElement),
            ) as unknown as D)

      if (escapeKey) {
        cleanups.push(
          attachEventListener(doc, 'keydown', (event) => {
            if (event.key !== 'Escape' || event.defaultPrevented) {
              return
            }
            if (!isTopOverlay(layerEntry)) {
              return
            }
            const details = makeDetails(REASONS.escapeKey, event)
            options.onDismiss(REASONS.escapeKey, event, details)
            if (!details.isCanceled && !details.isPropagationAllowed) {
              event.stopPropagation()
            }
          }),
        )
      }

      if (outsidePress) {
        const handlers = createOutsidePressHandlers({
          isEnabled: isOutsidePressEnabled,
          isInside,
          onPress: (event) => {
            const details = makeDetails(REASONS.outsidePress, event)
            options.onDismiss(REASONS.outsidePress, event, details)
          },
        })

        cleanups.push(
          attachEventListener(doc, 'pointerdown', handlers.pointerdown, outsidePressCapture),
          attachEventListener(doc, 'pointermove', handlers.pointermove, outsidePressCapture),
          attachEventListener(doc, 'pointerup', handlers.pointerup, outsidePressCapture),
          attachEventListener(doc, 'pointercancel', handlers.pointercancel, outsidePressCapture),
          attachEventListener(doc, 'click', handlers.click, false),
          () => handlers.dispose(),
        )
      }

      return () => {
        for (const cleanup of cleanups) {
          cleanup()
        }
      }
    },
  )
}
