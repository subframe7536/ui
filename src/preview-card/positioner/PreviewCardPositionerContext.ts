import { createContextProvider } from '../../internals/create-context-provider'
import type { OverlayPositionerContextValue } from '../../internals/overlay/positioner'

export type PreviewCardPositionerContextValue = OverlayPositionerContextValue

const [PreviewCardPositionerProvider, usePreviewCardPositionerContext] =
  createContextProvider<PreviewCardPositionerContextValue>('PreviewCardPositioner')

export { PreviewCardPositionerProvider, usePreviewCardPositionerContext }
