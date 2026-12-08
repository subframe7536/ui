import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type {
  Coords,
  HiddenState,
  OverflowEdges,
  ScrollAreaRootState,
  Size,
} from './ScrollAreaRoot'

export interface ScrollAreaOverflowEdgeThreshold {
  xStart: number
  xEnd: number
  yStart: number
  yEnd: number
}

export interface ScrollAreaRootContextValue {
  cornerSize: Accessor<Size>
  setCornerSize: Setter<Size>
  thumbSize: Accessor<Size>
  setThumbSize: Setter<Size>
  hasMeasuredScrollbar: Accessor<boolean>
  setHasMeasuredScrollbar: Setter<boolean>
  touchModality: Accessor<boolean>
  hovering: Accessor<boolean>
  setHovering: Setter<boolean>
  scrollingX: Accessor<boolean>
  scrollingY: Accessor<boolean>
  getViewportElement: () => HTMLDivElement | null
  setViewportElement: (element: HTMLDivElement | null) => void
  getScrollbarYElement: () => HTMLDivElement | null
  setScrollbarYElement: (element: HTMLDivElement | null) => void
  getThumbYElement: () => HTMLDivElement | null
  setThumbYElement: (element: HTMLDivElement | null) => void
  getScrollbarXElement: () => HTMLDivElement | null
  setScrollbarXElement: (element: HTMLDivElement | null) => void
  getThumbXElement: () => HTMLDivElement | null
  setThumbXElement: (element: HTMLDivElement | null) => void
  getCornerElement: () => HTMLDivElement | null
  setCornerElement: (element: HTMLDivElement | null) => void
  handlePointerDown: (event: PointerEvent) => void
  handlePointerMove: (event: PointerEvent) => void
  handlePointerUp: (event: PointerEvent) => void
  resetPointerDrag: () => void
  handleScroll: (scrollPosition: Coords) => void
  disableViewportSnap: () => void
  rootId: Accessor<string>
  hiddenState: Accessor<HiddenState>
  setHiddenState: Setter<HiddenState>
  overflowEdges: Accessor<OverflowEdges>
  setOverflowEdges: Setter<OverflowEdges>
  viewportState: ScrollAreaRootState
  overflowEdgeThreshold: Accessor<ScrollAreaOverflowEdgeThreshold>
}

export const [ScrollAreaRootContextProvider, useScrollAreaRootContext] =
  createContextProvider<ScrollAreaRootContextValue>('ScrollAreaRoot')
