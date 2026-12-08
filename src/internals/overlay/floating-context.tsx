import type { JSX } from '@solidjs/web'
import { untrack } from 'solid-js'
import type { Accessor } from 'solid-js'

import { createContextProvider } from '../create-context-provider'
import type { Align, Side } from '../types'

export type FloatingOverlayOwner = 'Popover' | 'Tooltip' | 'PreviewCard' | 'NavigationMenu'

export interface OverlayPortalContextValue {
  keepMounted: Accessor<boolean>
}

export interface OverlayPositionerContextValue {
  side: Accessor<Side>
  align: Accessor<Align>
  anchorHidden: Accessor<boolean>
  arrowUncentered: Accessor<boolean>
  arrowStyles: Accessor<JSX.CSSProperties>
  setArrowElement: (element: HTMLElement | undefined) => void
}

const PORTAL_CONTEXTS = {
  Popover: createContextProvider<OverlayPortalContextValue>('PopoverPortal'),
  Tooltip: createContextProvider<OverlayPortalContextValue>('TooltipPortal'),
  PreviewCard: createContextProvider<OverlayPortalContextValue>('PreviewCardPortal'),
  NavigationMenu: createContextProvider<OverlayPortalContextValue>('NavigationMenuPortal'),
} as const

const POSITIONER_CONTEXTS = {
  Popover: createContextProvider<OverlayPositionerContextValue>('PopoverPositioner'),
  Tooltip: createContextProvider<OverlayPositionerContextValue>('TooltipPositioner'),
  PreviewCard: createContextProvider<OverlayPositionerContextValue>('PreviewCardPositioner'),
  NavigationMenu: createContextProvider<OverlayPositionerContextValue>('NavigationMenuPositioner'),
} as const

/**
 * Provides portal mount state (`keepMounted`) scoped to the owning overlay primitive.
 */
export function OverlayPortalProvider(props: {
  owner: FloatingOverlayOwner
  value: OverlayPortalContextValue
  children: JSX.Element
}): JSX.Element {
  const [Provider] = PORTAL_CONTEXTS[untrack(() => props.owner)]
  const value = untrack(() => props.value)
  return <Provider value={value}>{props.children}</Provider>
}

export function useOverlayPortalContext(
  owner: FloatingOverlayOwner,
  optional?: false,
): OverlayPortalContextValue
export function useOverlayPortalContext(
  owner: FloatingOverlayOwner,
  optional: true,
): OverlayPortalContextValue | undefined
export function useOverlayPortalContext(
  owner: FloatingOverlayOwner,
  optional = false,
): OverlayPortalContextValue | undefined {
  const [, useOwnerContext] = PORTAL_CONTEXTS[owner]
  return useOwnerContext(optional)
}

/**
 * Provides floating positioner state (`side`, `align`, arrow registration) scoped to the owning overlay.
 */
export function OverlayPositionerProvider(props: {
  owner: FloatingOverlayOwner
  value: OverlayPositionerContextValue
  children: JSX.Element
}): JSX.Element {
  const [Provider] = POSITIONER_CONTEXTS[untrack(() => props.owner)]
  const value = untrack(() => props.value)
  return <Provider value={value}>{props.children}</Provider>
}

export function useOverlayPositionerContext(
  owner: FloatingOverlayOwner,
  optional?: false,
): OverlayPositionerContextValue
export function useOverlayPositionerContext(
  owner: FloatingOverlayOwner,
  optional: true,
): OverlayPositionerContextValue | undefined
export function useOverlayPositionerContext(
  owner: FloatingOverlayOwner,
  optional = false,
): OverlayPositionerContextValue | undefined {
  const [, useOwnerContext] = POSITIONER_CONTEXTS[owner]
  return useOwnerContext(optional)
}
