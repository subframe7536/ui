import type { Accessor } from 'solid-js'
import { createSignal, untrack } from 'solid-js'

import { createControllableValue } from '../../internals/controllable-value'
import { createContextProvider } from '../../internals/create-context-provider'
import { createChangeEventDetails } from '../../internals/event-details'
import type { BaseUIChangeEventDetails } from '../../internals/event-details'
import { REASONS } from '../../internals/reasons'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import { createId } from '../../internals/utils'

export type CollapsibleRootChangeEventReason = typeof REASONS.triggerPress | typeof REASONS.none

export type CollapsibleRootChangeEventDetails =
  BaseUIChangeEventDetails<CollapsibleRootChangeEventReason>

export interface CollapsibleRootState extends Record<string, unknown> {
  /**
   * Whether the collapsible panel is currently open.
   */
  open: boolean
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface CreateCollapsibleRootOptions {
  open: Accessor<boolean | undefined>
  defaultOpen: Accessor<boolean>
  disabled: Accessor<boolean>
  onOpenChange?: (open: boolean, eventDetails: CollapsibleRootChangeEventDetails) => void
}

export interface CollapsibleRootContextValue {
  /**
   * Default generated ID for the collapsible panel.
   */
  defaultPanelId: Accessor<string>
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: Accessor<boolean>
  /**
   * Handles trigger click/activation to toggle open state.
   */
  handleTrigger: (event: MouseEvent | KeyboardEvent) => void
  /**
   * Whether the collapsible panel is mounted for transition and hidden-state purposes.
   */
  mounted: Accessor<boolean>
  /**
   * Whether the collapsible panel is currently open.
   */
  open: Accessor<boolean>
  /**
   * The resolved ID of the collapsible panel.
   */
  panelId: Accessor<string | undefined>
  /**
   * Registers the panel DOM element for exit animation detection.
   */
  registerPanelElement: (element: HTMLElement) => () => void
  /**
   * Updates the open state with cancelable event details.
   */
  setOpen: (nextOpen: boolean, eventDetails: CollapsibleRootChangeEventDetails) => boolean
  /**
   * Registers or unregisters a manual panel ID.
   */
  setPanelId: (updater: (prev: string | null | undefined) => string | null | undefined) => void
  /**
   * Returns the current component state.
   */
  state: CollapsibleRootState
  /**
   * The transition status of the component.
   */
  transitionStatus: Accessor<TransitionStatus>
}

export function createCollapsibleRoot(
  options: CreateCollapsibleRootOptions,
): CollapsibleRootContextValue {
  const [open, setOpenState] = createControllableValue<boolean, CollapsibleRootChangeEventDetails>({
    value: options.open,
    defaultValue: options.defaultOpen,
    onChange: (nextOpen, eventDetails) => {
      options.onOpenChange?.(nextOpen, eventDetails)
    },
  })

  const transition = createTransitionStatus({ open })

  const defaultPanelId = createId(undefined, 'collapsible-panel')
  const [registeredPanelId, setRegisteredPanelId] = createSignal<string | null | undefined>(
    undefined,
  )

  const panelId = (): string | undefined => {
    const reg = registeredPanelId()
    return reg === null ? undefined : (reg ?? defaultPanelId())
  }

  const setPanelId = (
    updater: (prev: string | null | undefined) => string | null | undefined,
  ): void => {
    setRegisteredPanelId((prev) => updater(prev))
  }

  const setOpen = (nextOpen: boolean, eventDetails: CollapsibleRootChangeEventDetails): boolean =>
    setOpenState(nextOpen, eventDetails)

  const handleTrigger = (event: MouseEvent | KeyboardEvent): void => {
    if (untrack(options.disabled)) {
      return
    }
    const nextOpen = !untrack(open)
    const trigger = event.currentTarget instanceof Element ? event.currentTarget : undefined
    const eventDetails = createChangeEventDetails(REASONS.triggerPress, event, trigger)
    setOpen(nextOpen, eventDetails)
  }

  const state: CollapsibleRootState = {
    get open() {
      return open()
    },
    get disabled() {
      return options.disabled()
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  return {
    defaultPanelId,
    disabled: options.disabled,
    handleTrigger,
    mounted: transition.mounted,
    open,
    panelId,
    registerPanelElement: transition.registerElement,
    setOpen,
    setPanelId,
    state,
    transitionStatus: transition.transitionStatus,
  }
}

/**
 * @internal
 */
export const [
  CollapsibleRootContext,
  useCollapsibleRootContext,
  useOptionalCollapsibleRootContext,
] = createContextProvider<CollapsibleRootContextValue>('CollapsibleRoot')
