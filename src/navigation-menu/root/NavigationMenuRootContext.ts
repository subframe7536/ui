import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'
import type { OverlayStackEntry } from '../../internals/overlay/overlay-stack'
import type { Point } from '../../internals/overlay/safe-polygon'
import type {
  TransitionStatus,
  TransitionStatusController,
} from '../../internals/transition-status'
import type { Side } from '../../internals/types'

import type {
  NavigationMenuRoot,
  NavigationMenuRootChangeEventDetails,
  NavigationMenuRootChangeEventReason,
} from './NavigationMenuRoot'

export type NavigationMenuActivationDirection = 'left' | 'right' | 'up' | 'down' | null

export interface NavigationMenuPopupAutoSizeResetState {
  abortController: AbortController | null
  owner: unknown
}

export interface NavigationMenuChildNode {
  contains: (target: Node) => boolean
  isOpen: () => boolean
}

export interface NavigationMenuRootContextValue<Value = any> {
  open: Accessor<boolean>
  value: Accessor<NavigationMenuRoot.Value<Value>>
  setValue: (
    value: NavigationMenuRoot.Value<Value>,
    eventDetails: Omit<NavigationMenuRootChangeEventDetails, 'preventUnmountOnClose'>,
  ) => void
  transitionStatus: Accessor<TransitionStatus>
  mounted: Accessor<boolean>
  transition: TransitionStatusController
  rootElement: Accessor<HTMLElement | undefined>
  setRootElement: (element: HTMLElement | undefined) => void
  popupElement: Accessor<HTMLElement | undefined>
  setPopupElement: (element: HTMLElement | undefined) => void
  positionerElement: Accessor<HTMLElement | undefined>
  setPositionerElement: (element: HTMLElement | undefined) => void
  viewportElement: Accessor<HTMLElement | undefined>
  setViewportElement: (element: HTMLElement | undefined) => void
  viewportTargetElement: Accessor<HTMLElement | undefined>
  setViewportTargetElement: (element: HTMLElement | undefined) => void
  activeTriggerElement: Accessor<HTMLElement | undefined>
  registerTrigger: (itemValue: Accessor<any>, element: HTMLElement) => () => void
  prevTriggerElement: () => Element | null | undefined
  setPrevTriggerElement: (element: Element | null | undefined) => void
  currentContentElement: Accessor<HTMLDivElement | null>
  registerContent: (itemValue: Accessor<any>, element: HTMLDivElement) => () => void
  activationDirection: Accessor<NavigationMenuActivationDirection>
  setActivationDirection: (direction: NavigationMenuActivationDirection) => void
  nested: Accessor<boolean>
  delay: Accessor<number>
  closeDelay: Accessor<number>
  orientation: Accessor<'horizontal' | 'vertical'>
  viewportInert: Accessor<boolean>
  setViewportInert: (inert: boolean) => void
  side: Accessor<Side>
  setSideGetter: (getter: Accessor<Side> | undefined) => void
  openReason: Accessor<NavigationMenuRootChangeEventReason | undefined>
  setOpenReason: (reason: NavigationMenuRootChangeEventReason | undefined) => void
  beforeInsideRef: { current: HTMLSpanElement | null }
  afterInsideRef: { current: HTMLSpanElement | null }
  beforeOutsideRef: { current: HTMLSpanElement | null }
  afterOutsideRef: { current: HTMLSpanElement | null }
  popupAutoSizeResetRef: NavigationMenuPopupAutoSizeResetState
  layerEntry: OverlayStackEntry
  scheduleHoverOpen: (
    itemValue: Value,
    delayMs: number,
    event: MouseEvent,
    triggerEl?: Element,
  ) => void
  cancelHoverOpen: () => void
  scheduleHoverClose: (delayMs: number, event: MouseEvent, triggerEl?: Element) => void
  cancelHoverClose: () => void
  blockOutsidePointerEvents: (
    scopeElement: HTMLElement,
    triggerEl: HTMLElement,
    floatingEl: HTMLElement,
    safeSide?: Side,
    originPointer?: Point,
  ) => void
  restoreOutsidePointerEvents: () => void
  registerChildRoot: (child: NavigationMenuChildNode) => () => void
  descendantContains: (target: Node | null) => boolean
  hasOpenChild: () => boolean
  onChildHoverEnter: () => void
  onChildHoverLeave: (event: MouseEvent) => void
}

const [NavigationMenuRootProvider, , useOptionalNavigationMenuRootContext] =
  createContextProvider<NavigationMenuRootContextValue<any>>('NavigationMenuRoot')

function useNavigationMenuRootContext<Value = any>(
  optional?: false,
): NavigationMenuRootContextValue<Value>
function useNavigationMenuRootContext<Value = any>(
  optional: true,
): NavigationMenuRootContextValue<Value> | undefined
function useNavigationMenuRootContext<Value = any>(
  optional?: boolean,
): NavigationMenuRootContextValue<Value> | undefined {
  const context = useOptionalNavigationMenuRootContext() as
    | NavigationMenuRootContextValue<Value>
    | undefined
  if (context === undefined && !optional) {
    throw new Error(
      'Base UI: NavigationMenuRootContext is missing. Navigation Menu parts must be placed within <NavigationMenu.Root>.',
    )
  }
  return context
}

export {
  NavigationMenuRootProvider,
  useNavigationMenuRootContext,
  useOptionalNavigationMenuRootContext,
}
