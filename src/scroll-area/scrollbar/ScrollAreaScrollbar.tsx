import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { useDirection } from '../../internals/direction-context'
import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import type { ScrollAreaRootState } from '../root/ScrollAreaRoot'
import { useScrollAreaRootContext } from '../root/ScrollAreaRootContext'
import * as ScrollAreaRootCssVars from '../root/ScrollAreaRootCssVars'
import { containsElement, getEventTarget, getOffset, mergeStyles } from '../utils/getOffset'

import { ScrollAreaScrollbarContextProvider } from './ScrollAreaScrollbarContext'
import type { ScrollAreaScrollbarOrientation } from './ScrollAreaScrollbarContext'
import * as ScrollAreaScrollbarCssVars from './ScrollAreaScrollbarCssVars'

export interface ScrollAreaScrollbarState extends ScrollAreaRootState {
  /**
   * Whether the scroll area is being hovered.
   */
  hovering: boolean
  /**
   * Whether the scroll area is being scrolled.
   */
  scrolling: boolean
  /**
   * The orientation of the scrollbar.
   */
  orientation: ScrollAreaScrollbarOrientation
}

export interface ScrollAreaScrollbarProps extends BaseUIComponentProps<
  'div',
  ScrollAreaScrollbarState
> {
  /**
   * Whether the scrollbar controls vertical or horizontal scroll.
   * @default 'vertical'
   */
  orientation?: ScrollAreaScrollbarOrientation | undefined
  /**
   * Whether to keep the HTML element in the DOM when the viewport isn't scrollable.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * A vertical or horizontal scrollbar for the scroll area.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
 */
export function ScrollAreaScrollbar(props: ScrollAreaScrollbarProps): JSX.Element {
  const root = useScrollAreaRootContext()
  const direction = useDirection()

  const orientation = (): ScrollAreaScrollbarOrientation => props.orientation ?? 'vertical'
  const vertical = (): boolean => orientation() === 'vertical'
  const keepMounted = (): boolean => Boolean(props.keepMounted)

  const [scrollbarEl, setScrollbarEl] = createSignal<HTMLDivElement | null>(null)

  const hideTrackUntilMeasured = (): boolean => !root.hasMeasuredScrollbar() && !keepMounted()
  const isHidden = (): boolean => (vertical() ? root.hiddenState().y : root.hiddenState().x)
  const shouldRender = (): boolean => keepMounted() || !isHidden()
  const scrolling = (): boolean => (vertical() ? root.scrollingY() : root.scrollingX())

  createEffect(
    () => ({
      el: scrollbarEl(),
      isVertical: vertical(),
      rendered: shouldRender(),
    }),
    ({ el, isVertical, rendered }) => {
      if (!el || !rendered) {
        return
      }

      if (isVertical) {
        root.scrollbarYRef.current = el
      } else {
        root.scrollbarXRef.current = el
      }

      return () => {
        if (isVertical && root.scrollbarYRef.current === el) {
          root.scrollbarYRef.current = null
        } else if (!isVertical && root.scrollbarXRef.current === el) {
          root.scrollbarXRef.current = null
        }
      }
    },
  )

  createEffect(
    () => ({
      el: scrollbarEl(),
      rendered: shouldRender(),
      isVertical: vertical(),
      dir: direction(),
    }),
    ({ el, rendered, isVertical, dir }) => {
      if (!rendered || !el) {
        return
      }

      const handleWheel = (event: WheelEvent): void => {
        const viewportEl = root.viewportRef.current
        if (!viewportEl || event.ctrlKey) {
          return
        }

        const horizontal = !isVertical
        const scrollProperty = horizontal ? 'scrollLeft' : 'scrollTop'
        const delta = horizontal ? event.deltaX : event.deltaY
        if (delta === 0) {
          return
        }

        const maxScroll = horizontal
          ? viewportEl.scrollWidth - viewportEl.clientWidth
          : viewportEl.scrollHeight - viewportEl.clientHeight
        const minScroll = horizontal && dir === 'rtl' ? -maxScroll : 0
        const maxScrollValue = horizontal && dir === 'rtl' ? 0 : maxScroll
        const scrollValue = viewportEl[scrollProperty]

        if (
          (scrollValue <= minScroll && delta < 0) ||
          (scrollValue >= maxScrollValue && delta > 0)
        ) {
          return
        }

        event.preventDefault()

        viewportEl[scrollProperty] = Math.min(
          maxScrollValue,
          Math.max(minScroll, scrollValue + delta),
        )

        root.handleScroll({ x: viewportEl.scrollLeft, y: viewportEl.scrollTop })
      }

      el.addEventListener('wheel', handleWheel, { passive: false })
      return () => {
        el.removeEventListener('wheel', handleWheel)
      }
    },
  )

  function handleTrackPointerDown(event: PointerEvent): void {
    if (event.button !== 0) {
      return
    }

    const isVertical = untrack(vertical)
    const target = getEventTarget(event) as Element | null
    const thumbEl = isVertical ? root.thumbYRef.current : root.thumbXRef.current

    if (thumbEl && containsElement(thumbEl, target)) {
      return
    }

    const viewportEl = root.viewportRef.current
    if (!viewportEl) {
      return
    }

    const trackEl = isVertical ? root.scrollbarYRef.current : root.scrollbarXRef.current
    if (!thumbEl || !trackEl) {
      return
    }

    const axis = isVertical ? 'y' : 'x'
    const thumbOffset = getOffset(thumbEl, 'margin', axis)
    const scrollbarOffset = getOffset(trackEl, 'padding', axis)
    const thumbSizePx = isVertical ? thumbEl.offsetHeight : thumbEl.offsetWidth
    const trackRect = trackEl.getBoundingClientRect()
    const clickPosition = isVertical
      ? event.clientY - trackRect.top - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2
      : event.clientX - trackRect.left - thumbSizePx / 2 - scrollbarOffset + thumbOffset / 2

    const scrollableSize = isVertical ? viewportEl.scrollHeight : viewportEl.scrollWidth
    const viewportSize = isVertical ? viewportEl.clientHeight : viewportEl.clientWidth
    const trackSize = isVertical ? trackEl.offsetHeight : trackEl.offsetWidth

    const maxThumbOffset = trackSize - thumbSizePx - scrollbarOffset - thumbOffset
    if (maxThumbOffset <= 0) {
      return
    }

    const scrollRatio = clickPosition / maxThumbOffset
    const maxScrollDistance = scrollableSize - viewportSize
    const dir = untrack(direction)

    root.disableViewportSnap()

    if (isVertical) {
      viewportEl.scrollTop = scrollRatio * maxScrollDistance
    } else if (dir === 'rtl') {
      viewportEl.scrollLeft = -(1 - scrollRatio) * maxScrollDistance
    } else {
      viewportEl.scrollLeft = scrollRatio * maxScrollDistance
    }

    root.handleScroll({ x: viewportEl.scrollLeft, y: viewportEl.scrollTop })
    root.handlePointerDown(event)
  }

  const state = (): ScrollAreaScrollbarState => ({
    get scrolling() {
      return scrolling()
    },
    get hasOverflowX() {
      return !root.hiddenState().x
    },
    get hasOverflowY() {
      return !root.hiddenState().y
    },
    get overflowXStart() {
      return root.overflowEdges().xStart
    },
    get overflowXEnd() {
      return root.overflowEdges().xEnd
    },
    get overflowYStart() {
      return root.overflowEdges().yStart
    },
    get overflowYEnd() {
      return root.overflowEdges().yEnd
    },
    get cornerHidden() {
      return root.hiddenState().corner
    },
    get hovering() {
      return root.hovering()
    },
    get orientation() {
      return orientation()
    },
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const isVertical = vertical()
    const thumb = root.thumbSize()
    const baseStyle: JSX.CSSProperties = {
      position: 'absolute',
      'touch-action': 'none',
      '-webkit-user-select': 'none',
      'user-select': 'none',
      visibility: hideTrackUntilMeasured() ? 'hidden' : undefined,
      ...(isVertical
        ? {
            top: 0,
            bottom: `var(${ScrollAreaRootCssVars.scrollAreaCornerHeight})`,
            'inset-inline-end': 0,
            [ScrollAreaScrollbarCssVars.scrollAreaThumbHeight]: `${thumb.height}px`,
          }
        : {
            'inset-inline-start': 0,
            'inset-inline-end': `var(${ScrollAreaRootCssVars.scrollAreaCornerWidth})`,
            bottom: 0,
            [ScrollAreaScrollbarCssVars.scrollAreaThumbWidth]: `${thumb.width}px`,
          }),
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
    'orientation',
    'keepMounted',
    'onPointerDown',
    'onMouseDown',
    'onPointerUp',
    'onPointerCancel',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ScrollAreaScrollbarState) => JSX.Element)(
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
    <Show when={shouldRender()}>
      <ScrollAreaScrollbarContextProvider value={{ orientation }}>
        <Render
          data-id={`${root.rootId()}-scrollbar`}
          aria-hidden="true"
          data-orientation={orientation()}
          data-hovering={root.hovering() ? '' : undefined}
          data-scrolling={scrolling() ? '' : undefined}
          data-has-overflow-x={!root.hiddenState().x ? '' : undefined}
          data-has-overflow-y={!root.hiddenState().y ? '' : undefined}
          data-overflow-x-start={root.overflowEdges().xStart ? '' : undefined}
          data-overflow-x-end={root.overflowEdges().xEnd ? '' : undefined}
          data-overflow-y-start={root.overflowEdges().yStart ? '' : undefined}
          data-overflow-y-end={root.overflowEdges().yEnd ? '' : undefined}
          {...rest}
          ref={[
            props.ref,
            (el) => {
              setScrollbarEl(el as HTMLDivElement)
            },
          ]}
          onPointerDown={composeHandlers(props.onPointerDown, handleTrackPointerDown)}
          onMouseDown={composeHandlers(props.onMouseDown, (event) => {
            event.preventDefault()
          })}
          onPointerUp={composeHandlers(props.onPointerUp, root.handlePointerUp)}
          onPointerCancel={composeHandlers(props.onPointerCancel, root.handlePointerUp)}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={resolvedStyle()}
        />
      </ScrollAreaScrollbarContextProvider>
    </Show>
  )
}

export namespace ScrollAreaScrollbar {
  export type State = ScrollAreaScrollbarState
  export type Props = ScrollAreaScrollbarProps
}
