import { createContextProvider } from '../../internals/create-context-provider'
import type { OverlayPositionerContextValue } from '../../internals/overlay/positioner'

export type PopoverPositionerContextValue = OverlayPositionerContextValue

const [PopoverPositionerProvider, usePopoverPositionerContext] =
  createContextProvider<PopoverPositionerContextValue>('PopoverPositioner')

export { PopoverPositionerProvider, usePopoverPositionerContext }
