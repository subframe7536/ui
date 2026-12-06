import type { JSX } from '@solidjs/web'
import { createEffect, omit, onCleanup, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useScrollAreaRootContext } from '../root/ScrollAreaRootContext'
import { useScrollAreaScrollbarContext } from '../scrollbar/ScrollAreaScrollbarContext'
import type { ScrollAreaScrollbarOrientation } from '../scrollbar/ScrollAreaScrollbarContext'
import * as ScrollAreaScrollbarCssVars from '../scrollbar/ScrollAreaScrollbarCssVars'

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

  let thumbEl: HTMLDivElement | null = null

  const vertical = (): boolean => scrollbar.orientation() === 'vertical'
  const scrolling = (): boolean => (vertical() ? root.scrollingY() : root.scrollingX())

  createEffect(vertical, (isVertical) => {
    if (!thumbEl) {
      return
    }
    if (isVertical) {
      root.thumbYRef.current = thumbEl
    } else {
      root.thumbXRef.current = thumbEl
    }
    return () => {
      if (isVertical && root.thumbYRef.current === thumbEl) {
        root.thumbYRef.current = null
      } else if (!isVertical && root.thumbXRef.current === thumbEl) {
        root.thumbXRef.current = null
      }
    }
  })

  onCleanup(() => {
    if (!thumbEl) {
      return
    }
    if (root.thumbYRef.current === thumbEl) {
      root.thumbYRef.current = null
    }
    if (root.thumbXRef.current === thumbEl) {
      root.thumbXRef.current = null
    }
    thumbEl = null
  })

  const state: ScrollAreaThumbState = {
    get scrolling() {
      return scrolling()
    },
    get orientation() {
      return scrollbar.orientation()
    },
  }

  const baseStyle = (): JSX.CSSProperties | undefined => {
    const baseStyle: JSX.CSSProperties = {
      visibility: root.hasMeasuredScrollbar() ? undefined : 'hidden',
      ...(vertical()
        ? { height: `var(${ScrollAreaScrollbarCssVars.scrollAreaThumbHeight})` }
        : { width: `var(${ScrollAreaScrollbarCssVars.scrollAreaThumbWidth})` }),
    }
    return baseStyle
  }

  const rest = omit(
    props,
    'ref',
    'onPointerDown',
    'onPointerMove',
    'onPointerUp',
    'onPointerCancel',
  )

  return (
    <Render
      defaultTag="div"
      state={state}
      data-orientation={scrollbar.orientation()}
      data-scrolling={scrolling() ? '' : undefined}
      {...rest}
      ref={[
        props.ref,
        (el) => {
          thumbEl = el as HTMLDivElement
          if (untrack(vertical)) {
            root.thumbYRef.current = thumbEl
          } else {
            root.thumbXRef.current = thumbEl
          }
        },
      ]}
      onPointerDown={composeHandlers(props.onPointerDown, root.handlePointerDown)}
      onPointerMove={composeHandlers(props.onPointerMove, root.handlePointerMove)}
      onPointerUp={composeHandlers(props.onPointerUp, root.handlePointerUp)}
      onPointerCancel={composeHandlers(props.onPointerCancel, root.handlePointerUp)}
      baseStyle={baseStyle()}
    />
  )
}

export namespace ScrollAreaThumb {
  export type State = ScrollAreaThumbState
  export type Props = ScrollAreaThumbProps
}
