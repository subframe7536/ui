import type { JSX } from '@solidjs/web'
import { createSignal, onCleanup, untrack } from 'solid-js'

import { createTimeout } from '../../internals/timeout-manager'

import { TooltipGroupProvider } from './TooltipProviderContext'
import type { TooltipProviderContextValue } from './TooltipProviderContext'

export interface TooltipProviderState {}

export interface TooltipProviderProps {
  children?: JSX.Element
  /**
   * How long to wait before opening the tooltip on hover. Specified in milliseconds.
   */
  delay?: number | undefined
  /**
   * How long to wait before closing a tooltip. Specified in milliseconds.
   */
  closeDelay?: number | undefined
  /**
   * Another tooltip will open instantly if the previous tooltip
   * is closed within this timeout. Specified in milliseconds.
   * @default 400
   */
  timeout?: number | undefined
}

/**
 * Provides a shared delay for multiple tooltips. The grouping logic ensures that
 * once a tooltip becomes visible, the adjacent tooltips will be shown instantly.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipProvider(props: TooltipProviderProps): JSX.Element {
  const [activeId, setActiveId] = createSignal<string | null>(null, { ownedWrite: true })
  const [isInstantPhase, setIsInstantPhase] = createSignal(false, { ownedWrite: true })

  const cooldownTimer = createTimeout()
  const registeredTooltips = new Map<string, () => void>()

  onCleanup(() => {
    cooldownTimer.clear()
    registeredTooltips.clear()
  })

  const contextValue: TooltipProviderContextValue = {
    delay: () => props.delay,
    closeDelay: () => props.closeDelay,
    timeout: () => props.timeout ?? 400,
    activeId,
    isInstantPhase,
    registerTooltip(id, closeImmediate) {
      registeredTooltips.set(id, closeImmediate)
      return () => {
        if (registeredTooltips.get(id) === closeImmediate) {
          registeredTooltips.delete(id)
        }
      }
    },
    notifyOpen(id) {
      cooldownTimer.clear()
      const prevId = untrack(activeId)
      if (prevId !== null && prevId !== id) {
        setIsInstantPhase(true)
        registeredTooltips.get(prevId)?.()
      }
      setActiveId(id)
    },
    notifyClose(id) {
      if (untrack(activeId) !== id) {
        return
      }
      const timeoutMs = props.timeout ?? 400
      if (timeoutMs <= 0) {
        setActiveId(null)
        setIsInstantPhase(false)
        return
      }
      cooldownTimer.start(timeoutMs, () => {
        setActiveId(null)
        setIsInstantPhase(false)
      })
    },
  }

  return <TooltipGroupProvider value={contextValue}>{props.children}</TooltipGroupProvider>
}

export namespace TooltipProvider {
  export type State = TooltipProviderState
  export type Props = TooltipProviderProps
}
