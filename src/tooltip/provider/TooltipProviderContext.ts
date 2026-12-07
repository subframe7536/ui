import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface TooltipProviderContextValue {
  /**
   * Shared open delay in milliseconds.
   */
  delay: Accessor<number | undefined>
  /**
   * Shared close delay in milliseconds.
   */
  closeDelay: Accessor<number | undefined>
  /**
   * Cooldown timeout in milliseconds during which adjacent tooltips open instantly.
   */
  timeout: Accessor<number>
  /**
   * The currently active tooltip ID within this provider group, or `null` when idle.
   */
  activeId: Accessor<string | null>
  /**
   * Whether the group is currently in the instant-open phase (switching between adjacent tooltips).
   */
  isInstantPhase: Accessor<boolean>
  /**
   * Registers a tooltip root with this provider so sibling opens can close it immediately.
   */
  registerTooltip: (id: string, closeImmediate: () => void) => () => void
  /**
   * Notifies the provider that a tooltip opened. Closes any other open sibling tooltip immediately.
   */
  notifyOpen: (id: string) => void
  /**
   * Notifies the provider that a tooltip closed. Starts the cooldown timer before leaving the warm phase.
   */
  notifyClose: (id: string) => void
}

const [TooltipGroupProvider, useTooltipProviderContext] =
  createContextProvider<TooltipProviderContextValue>('TooltipProvider')

export { TooltipGroupProvider, useTooltipProviderContext }

export const useOptionalTooltipProviderContext = () => useTooltipProviderContext(true)
