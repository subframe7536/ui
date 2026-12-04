import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { useScrollAreaRootContext } from '../root/ScrollAreaRootContext'
import { useScrollAreaScrollbarContext } from '../scrollbar/ScrollAreaScrollbarContext'
import type { ScrollAreaScrollbarOrientation } from '../scrollbar/ScrollAreaScrollbarContext'
import * as ScrollAreaScrollbarCssVars from '../scrollbar/ScrollAreaScrollbarCssVars'
import { mergeStyles } from '../utils/getOffset'

export interface ScrollAreaThumbState extends Record<string, unknown> {
  /**
   * Whether the scroll area is being scrolled.
   */
  scrolling: boolean
  /**
   * The component orientation.
   */
  orientation: ScrollAreaScrollbarOrientation
}

export interface ScrollAreaThumbProps extends BaseUIComponentProps<'div', ScrollAreaThumbState> {}

/**
 * The draggable part of the scrollbar that indicates the current scroll position.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
 */
export function ScrollAreaThumb(props: ScrollAreaThumbProps): JSX.Element {
  const root = useScrollAreaRootContext()
  const scrollbar = useScrollAreaScrollbarContext()

  const [thumbEl, setThumbEl] = createSignal<HTMLDivElement | null>(null)

  const vertical = (): boolean => scrollbar.orientation() === 'vertical'
  const scrolling = (): boolean => (vertical() ? root.scrollingY() : root.scrollingX())

  createEffect(
    () => ({
      el: thumbEl(),
      isVertical: vertical(),
    }),
    ({ el, isVertical }) => {
      if (!el) {
        return
      }

      if (isVertical) {
        root.thumbYRef.current = el
      } else {
        root.thumbXRef.current = el
      }

      return () => {
        if (isVertical && root.thumbYRef.current === el) {
          root.thumbYRef.current = null
        } else if (!isVertical && root.thumbXRef.current === el) {
          root.thumbXRef.current = null
        }
      }
    },
  )

  const state = (): ScrollAreaThumbState => ({
    get scrolling() {
      return scrolling()
    },
    get orientation() {
      return scrollbar.orientation()
    },
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const baseStyle: JSX.CSSProperties = {
      visibility: root.hasMeasuredScrollbar() ? undefined : 'hidden',
      ...(vertical()
        ? { height: `var(${ScrollAreaScrollbarCssVars.scrollAreaThumbHeight})` }
        : { width: `var(${ScrollAreaScrollbarCssVars.scrollAreaThumbWidth})` }),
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
    'onPointerDown',
    'onPointerMove',
    'onPointerUp',
    'onPointerCancel',
  )

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ScrollAreaThumbState) => JSX.Element)(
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
    <Render
      data-orientation={scrollbar.orientation()}
      data-scrolling={scrolling() ? '' : undefined}
      {...rest}
      ref={[
        props.ref,
        (el) => {
          setThumbEl(el as HTMLDivElement)
        },
      ]}
      onPointerDown={composeHandlers(props.onPointerDown, root.handlePointerDown)}
      onPointerMove={composeHandlers(props.onPointerMove, root.handlePointerMove)}
      onPointerUp={composeHandlers(props.onPointerUp, root.handlePointerUp)}
      onPointerCancel={composeHandlers(props.onPointerCancel, root.handlePointerUp)}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace ScrollAreaThumb {
  export type State = ScrollAreaThumbState
  export type Props = ScrollAreaThumbProps
}
