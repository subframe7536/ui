import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useCSPContext } from '../../internals/csp-context'
import { composeHandlers } from '../../internals/events'
import { createTimeout } from '../../internals/timeout-manager'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'
import { DISABLE_SCROLLBAR_CSS, SCROLL_AREA_CONTENT_CSS, SCROLL_TIMEOUT } from '../constants'
import * as ScrollAreaScrollbarDataAttributes from '../scrollbar/ScrollAreaScrollbarDataAttributes'
import { containsElement, getOffset, mergeStyles } from '../utils/getOffset'

import { ScrollAreaRootContextProvider } from './ScrollAreaRootContext'
import type {
  ScrollAreaOverflowEdgeThreshold,
  ScrollAreaRootContextValue,
} from './ScrollAreaRootContext'
import * as ScrollAreaRootCssVars from './ScrollAreaRootCssVars'

const DEFAULT_COORDS = { x: 0, y: 0 }
const DEFAULT_SIZE = { width: 0, height: 0 }
const DEFAULT_OVERFLOW_EDGES = { xStart: false, xEnd: false, yStart: false, yEnd: false }
const DEFAULT_HIDDEN_STATE = { x: true, y: true, corner: true }

export type HiddenState = typeof DEFAULT_HIDDEN_STATE
export type OverflowEdges = typeof DEFAULT_OVERFLOW_EDGES
export type Size = typeof DEFAULT_SIZE
export type Coords = typeof DEFAULT_COORDS

export interface ScrollAreaRootState extends Record<string, unknown> {
  /**
   * Whether the scroll area is being scrolled.
   */
  scrolling: boolean
  /**
   * Whether horizontal overflow is present.
   */
  hasOverflowX: boolean
  /**
   * Whether vertical overflow is present.
   */
  hasOverflowY: boolean
  /**
   * Whether there is overflow on the inline start side for the horizontal axis.
   */
  overflowXStart: boolean
  /**
   * Whether there is overflow on the inline end side for the horizontal axis.
   */
  overflowXEnd: boolean
  /**
   * Whether there is overflow on the block start side.
   */
  overflowYStart: boolean
  /**
   * Whether there is overflow on the block end side.
   */
  overflowYEnd: boolean
  /**
   * Whether the scrollbar corner is hidden.
   */
  cornerHidden: boolean
}

export interface ScrollAreaRootProps extends BaseUIComponentProps<'div', ScrollAreaRootState> {
  /**
   * The threshold in pixels that must be passed before the overflow edge attributes are applied.
   * Accepts a single number for all edges or an object to configure them individually.
   * @default 0
   */
  overflowEdgeThreshold?:
    | number
    | Partial<{
        xStart: number
        xEnd: number
        yStart: number
        yEnd: number
      }>
    | undefined
}

function normalizeOverflowEdgeThreshold(
  threshold: ScrollAreaRootProps['overflowEdgeThreshold'],
): ScrollAreaOverflowEdgeThreshold {
  const thresholds =
    typeof threshold === 'number'
      ? { xStart: threshold, xEnd: threshold, yStart: threshold, yEnd: threshold }
      : threshold

  return {
    xStart: Math.max(0, thresholds?.xStart || 0),
    xEnd: Math.max(0, thresholds?.xEnd || 0),
    yStart: Math.max(0, thresholds?.yStart || 0),
    yEnd: Math.max(0, thresholds?.yEnd || 0),
  }
}

/**
 * Groups all parts of the scroll area.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
 */
export function ScrollAreaRoot(props: ScrollAreaRootProps): JSX.Element {
  const overflowEdgeThreshold = createMemo(() =>
    normalizeOverflowEdgeThreshold(props.overflowEdgeThreshold),
  )

  const rootId = createId()
  const scrollYTimeout = createTimeout()
  const scrollXTimeout = createTimeout()
  const csp = useCSPContext()

  const [hovering, setHovering] = createSignal(false)
  const [scrollingX, setScrollingX] = createSignal(false)
  const [scrollingY, setScrollingY] = createSignal(false)
  const [touchModality, setTouchModality] = createSignal(false)
  const [hasMeasuredScrollbar, setHasMeasuredScrollbar] = createSignal(false)
  const [cornerSize, setCornerSize] = createSignal<Size>(DEFAULT_SIZE)
  const [thumbSize, setThumbSize] = createSignal<Size>(DEFAULT_SIZE)
  const [overflowEdges, setOverflowEdges] = createSignal<OverflowEdges>(DEFAULT_OVERFLOW_EDGES)
  const [hiddenState, setHiddenState] = createSignal<HiddenState>(DEFAULT_HIDDEN_STATE)

  let rootEl: HTMLDivElement | null = null
  const viewportRef: { current: HTMLDivElement | null } = { current: null }
  const scrollbarYRef: { current: HTMLDivElement | null } = { current: null }
  const scrollbarXRef: { current: HTMLDivElement | null } = { current: null }
  const thumbYRef: { current: HTMLDivElement | null } = { current: null }
  const thumbXRef: { current: HTMLDivElement | null } = { current: null }
  const cornerRef: { current: HTMLDivElement | null } = { current: null }

  let activePointerId: number | null = null
  let startY = 0
  let startX = 0
  let startScrollTop = 0
  let startScrollLeft = 0
  let currentOrientation: 'vertical' | 'horizontal' = 'vertical'
  let scrollPosition: Coords = DEFAULT_COORDS
  let savedSnapType: string | null = null

  function startScrolling(vertical: boolean): void {
    const setScrolling = vertical ? setScrollingY : setScrollingX
    const timeout = vertical ? scrollYTimeout : scrollXTimeout

    setScrolling(true)
    timeout.start(SCROLL_TIMEOUT, () => {
      setScrolling(false)
    })
  }

  function handleScroll(nextScrollPosition: Coords): void {
    const offsetX = nextScrollPosition.x - scrollPosition.x
    const offsetY = nextScrollPosition.y - scrollPosition.y

    scrollPosition = nextScrollPosition

    if (offsetY !== 0) {
      startScrolling(true)
    }

    if (offsetX !== 0) {
      startScrolling(false)
    }
  }

  function disableViewportSnap(): void {
    const viewportEl = viewportRef.current
    if (viewportEl && savedSnapType === null) {
      savedSnapType = viewportEl.style.scrollSnapType
      viewportEl.style.scrollSnapType = 'none'
    }
  }

  function handlePointerDown(event: PointerEvent): void {
    if (event.button !== 0) {
      return
    }

    if (activePointerId !== null) {
      const activeThumb = currentOrientation === 'vertical' ? thumbYRef.current : thumbXRef.current
      if (activeThumb?.hasPointerCapture?.(activePointerId)) {
        return
      }
    }

    activePointerId = event.pointerId
    startY = event.clientY
    startX = event.clientX
    const currentTarget = event.currentTarget as Element | null
    const attrOrientation = currentTarget?.getAttribute(
      ScrollAreaScrollbarDataAttributes.orientation,
    )
    currentOrientation = attrOrientation === 'horizontal' ? 'horizontal' : 'vertical'

    const viewportEl = viewportRef.current
    if (viewportEl) {
      startScrollTop = viewportEl.scrollTop
      startScrollLeft = viewportEl.scrollLeft
      disableViewportSnap()
    }

    const thumb = currentOrientation === 'vertical' ? thumbYRef.current : thumbXRef.current
    thumb?.setPointerCapture?.(event.pointerId)
  }

  function handlePointerUp(event: PointerEvent): void {
    if (event.pointerId !== activePointerId) {
      return
    }

    activePointerId = null
    ;(currentOrientation === 'vertical' ? setScrollingY : setScrollingX)(false)

    if (savedSnapType !== null) {
      if (viewportRef.current) {
        viewportRef.current.style.scrollSnapType = savedSnapType
      }
      savedSnapType = null
    }

    const thumb = currentOrientation === 'vertical' ? thumbYRef.current : thumbXRef.current
    if (thumb?.hasPointerCapture?.(event.pointerId)) {
      thumb.releasePointerCapture?.(event.pointerId)
    }
  }

  function handlePointerMove(event: PointerEvent): void {
    if (event.pointerId !== activePointerId) {
      return
    }

    if (event.buttons % 2 === 0) {
      handlePointerUp(event)
      return
    }

    const viewportEl = viewportRef.current
    if (!viewportEl) {
      return
    }

    const vertical = currentOrientation === 'vertical'
    const thumbEl = vertical ? thumbYRef.current : thumbXRef.current
    const scrollbarEl = vertical ? scrollbarYRef.current : scrollbarXRef.current
    if (!thumbEl || !scrollbarEl) {
      return
    }

    const axis = vertical ? 'y' : 'x'
    const scrollbarOffset = getOffset(scrollbarEl, 'padding', axis)
    const thumbOffset = getOffset(thumbEl, 'margin', axis)
    const thumbSizePx = vertical ? thumbEl.offsetHeight : thumbEl.offsetWidth
    const trackSize = vertical ? scrollbarEl.offsetHeight : scrollbarEl.offsetWidth
    const maxThumbOffset = trackSize - thumbSizePx - scrollbarOffset - thumbOffset
    const delta = vertical ? event.clientY - startY : event.clientX - startX
    const scrollRatio = maxThumbOffset <= 0 ? 0 : delta / maxThumbOffset

    const scrollableSize = vertical ? viewportEl.scrollHeight : viewportEl.scrollWidth
    const viewportSize = vertical ? viewportEl.clientHeight : viewportEl.clientWidth
    const startScroll = vertical ? startScrollTop : startScrollLeft
    const nextScroll = startScroll + scrollRatio * (scrollableSize - viewportSize)

    if (vertical) {
      viewportEl.scrollTop = nextScroll
    } else {
      viewportEl.scrollLeft = nextScroll
    }
    event.preventDefault()

    startScrolling(vertical)
  }

  function handleTouchModalityChange(event: PointerEvent): void {
    setTouchModality(event.pointerType === 'touch')
  }

  function handlePointerEnterOrMove(event: PointerEvent): void {
    handleTouchModalityChange(event)

    if (event.pointerType !== 'touch') {
      const isTargetRootChild = containsElement(rootEl, event.target as Element | null)
      setHovering(isTargetRootChild)
    }
  }

  const scrolling = (): boolean => scrollingX() || scrollingY()

  const state = (): ScrollAreaRootState => ({
    get scrolling() {
      return scrolling()
    },
    get hasOverflowX() {
      return !hiddenState().x
    },
    get hasOverflowY() {
      return !hiddenState().y
    },
    get overflowXStart() {
      return overflowEdges().xStart
    },
    get overflowXEnd() {
      return overflowEdges().xEnd
    },
    get overflowYStart() {
      return overflowEdges().yStart
    },
    get overflowYEnd() {
      return overflowEdges().yEnd
    },
    get cornerHidden() {
      return hiddenState().corner
    },
  })

  const contextValue: ScrollAreaRootContextValue = {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleScroll,
    disableViewportSnap,
    cornerSize,
    setCornerSize,
    thumbSize,
    setThumbSize,
    hasMeasuredScrollbar,
    setHasMeasuredScrollbar,
    touchModality,
    cornerRef,
    scrollingX,
    scrollingY,
    hovering,
    setHovering,
    viewportRef,
    scrollbarYRef,
    scrollbarXRef,
    thumbYRef,
    thumbXRef,
    rootId,
    hiddenState,
    setHiddenState,
    overflowEdges,
    setOverflowEdges,
    viewportState: state,
    overflowEdgeThreshold,
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const corner = cornerSize()
    const baseStyle: JSX.CSSProperties = {
      position: 'relative',
      [ScrollAreaRootCssVars.scrollAreaCornerHeight]: `${corner.height}px`,
      [ScrollAreaRootCssVars.scrollAreaCornerWidth]: `${corner.width}px`,
    }
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    return mergeStyles(baseStyle, userStyle)
  }

  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'ref',
    'overflowEdgeThreshold',
    'onPointerEnter',
    'onPointerMove',
    'onPointerDown',
    'onPointerLeave',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ScrollAreaRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <ScrollAreaRootContextProvider value={contextValue}>
      <Show when={!csp.disableStyleElements()}>
        <style nonce={csp.nonce()}>{DISABLE_SCROLLBAR_CSS + SCROLL_AREA_CONTENT_CSS}</style>
      </Show>
      <Render
        role="presentation"
        data-hovering={hovering() ? '' : undefined}
        data-scrolling={scrolling() ? '' : undefined}
        data-has-overflow-x={!hiddenState().x ? '' : undefined}
        data-has-overflow-y={!hiddenState().y ? '' : undefined}
        data-overflow-x-start={overflowEdges().xStart ? '' : undefined}
        data-overflow-x-end={overflowEdges().xEnd ? '' : undefined}
        data-overflow-y-start={overflowEdges().yStart ? '' : undefined}
        data-overflow-y-end={overflowEdges().yEnd ? '' : undefined}
        {...rest}
        ref={[
          props.ref,
          (el) => {
            rootEl = el as HTMLDivElement
          },
        ]}
        onPointerEnter={composeHandlers(props.onPointerEnter, handlePointerEnterOrMove)}
        onPointerMove={composeHandlers(props.onPointerMove, handlePointerEnterOrMove)}
        onPointerDown={composeHandlers(props.onPointerDown, handleTouchModalityChange)}
        onPointerLeave={composeHandlers(props.onPointerLeave, () => {
          setHovering(false)
        })}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={resolvedStyle()}
      />
    </ScrollAreaRootContextProvider>
  )
}

export namespace ScrollAreaRoot {
  export type State = ScrollAreaRootState
  export type Props = ScrollAreaRootProps
}
