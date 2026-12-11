import { createContextProvider } from '../../internals/create-context-provider'
import type { OverlayPositionerContextValue } from '../../internals/overlay/positioner'

export type TooltipPositionerContextValue = OverlayPositionerContextValue

const [TooltipPositionerProvider, useTooltipPositionerContext] =
  createContextProvider<TooltipPositionerContextValue>('TooltipPositioner')

export { TooltipPositionerProvider, useTooltipPositionerContext }
