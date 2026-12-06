import type { JSX } from '@solidjs/web'
import { createContext, untrack, useContext } from 'solid-js'
import type { Accessor } from 'solid-js'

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

const PORTAL_MISSING_MESSAGES: Record<FloatingOverlayOwner, string> = {
  Popover: 'Base UI: usePopoverPortalContext must be used inside <PopoverPortalProvider>.',
  Tooltip: 'Base UI: <Tooltip.Portal> is missing.',
  PreviewCard: 'Base UI: <PreviewCard.Portal> is missing.',
  NavigationMenu: 'Base UI: <NavigationMenu.Portal> is missing.',
}

const POSITIONER_MISSING_MESSAGES: Record<FloatingOverlayOwner, string> = {
  Popover: 'Base UI: usePopoverPositionerContext must be used inside <PopoverPositionerProvider>.',
  Tooltip:
    'Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>.',
  PreviewCard:
    'Base UI: PreviewCardPositionerContext is missing. PreviewCardPositioner parts must be placed within <PreviewCard.Positioner>.',
  NavigationMenu:
    'Base UI: NavigationMenuPositionerContext is missing. NavigationMenuPositioner parts must be placed within <NavigationMenu.Positioner>.',
}

const PORTAL_CONTEXTS: Record<
  FloatingOverlayOwner,
  ReturnType<typeof createContext<OverlayPortalContextValue | null>>
> = {
  Popover: createContext<OverlayPortalContextValue | null>(null),
  Tooltip: createContext<OverlayPortalContextValue | null>(null),
  PreviewCard: createContext<OverlayPortalContextValue | null>(null),
  NavigationMenu: createContext<OverlayPortalContextValue | null>(null),
}

const POSITIONER_CONTEXTS: Record<
  FloatingOverlayOwner,
  ReturnType<typeof createContext<OverlayPositionerContextValue | null>>
> = {
  Popover: createContext<OverlayPositionerContextValue | null>(null),
  Tooltip: createContext<OverlayPositionerContextValue | null>(null),
  PreviewCard: createContext<OverlayPositionerContextValue | null>(null),
  NavigationMenu: createContext<OverlayPositionerContextValue | null>(null),
}

/**
 * Provides portal mount state (`keepMounted`) scoped to the owning overlay primitive.
 */
export function OverlayPortalProvider(props: {
  owner: FloatingOverlayOwner
  value: OverlayPortalContextValue
  children: JSX.Element
}): JSX.Element {
  const Context = PORTAL_CONTEXTS[untrack(() => props.owner)]
  return <Context value={props.value}>{props.children}</Context>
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
  const value = useContext(PORTAL_CONTEXTS[owner])
  if (!value && !optional) {
    throw new Error(PORTAL_MISSING_MESSAGES[owner])
  }
  return value ?? undefined
}

/**
 * Provides floating positioner state (`side`, `align`, arrow registration) scoped to the owning overlay.
 */
export function OverlayPositionerProvider(props: {
  owner: FloatingOverlayOwner
  value: OverlayPositionerContextValue
  children: JSX.Element
}): JSX.Element {
  const Context = POSITIONER_CONTEXTS[untrack(() => props.owner)]
  return <Context value={props.value}>{props.children}</Context>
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
  const value = useContext(POSITIONER_CONTEXTS[owner])
  if (!value && !optional) {
    throw new Error(POSITIONER_MISSING_MESSAGES[owner])
  }
  return value ?? undefined
}
