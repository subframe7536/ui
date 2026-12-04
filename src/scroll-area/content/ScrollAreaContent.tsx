import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  NativeClassValue,
  RenderElementProps,
} from '../../internals/types'
import { SCROLL_AREA_CONTENT_CLASS_NAME } from '../constants'
import type { ScrollAreaRootState } from '../root/ScrollAreaRoot'
import { useScrollAreaRootContext } from '../root/ScrollAreaRootContext'
import { mergeClass, mergeStyles } from '../utils/getOffset'
import { useScrollAreaViewportContext } from '../viewport/ScrollAreaViewportContext'

export interface ScrollAreaContentState extends ScrollAreaRootState {}

export interface ScrollAreaContentProps extends BaseUIComponentProps<
  'div',
  ScrollAreaContentState
> {}

/**
 * A container for the content of the scroll area.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
 */
export function ScrollAreaContent(props: ScrollAreaContentProps): JSX.Element {
  const { computeThumbPosition } = useScrollAreaViewportContext()
  const root = useScrollAreaRootContext()

  const [contentEl, setContentEl] = createSignal<HTMLDivElement | null>(null)
  const computeOnInitialResize = untrack(root.hasMeasuredScrollbar)

  createEffect(
    () => contentEl(),
    (el) => {
      if (typeof ResizeObserver === 'undefined' || !el) {
        return
      }

      let hasInitialized = false
      const resizeObserver = new ResizeObserver(() => {
        if (!hasInitialized) {
          hasInitialized = true
          if (!computeOnInitialResize) {
            return
          }
        }

        computeThumbPosition()
      })

      resizeObserver.observe(el)

      return () => {
        resizeObserver.disconnect()
      }
    },
  )

  const resolvedClass = (): NativeClassValue => {
    const userClass =
      typeof props.class === 'function' ? props.class(root.viewportState()) : props.class
    return mergeClass(SCROLL_AREA_CONTENT_CLASS_NAME, userClass)
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const userStyle =
      typeof props.style === 'function' ? props.style(root.viewportState()) : props.style
    return mergeStyles(
      {
        'min-width': '100%',
        display: 'table',
      },
      userStyle,
    )
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: ScrollAreaContentState) => JSX.Element)(
          p as Record<string, unknown>,
          root.viewportState(),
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
      role="presentation"
      data-scrolling={root.scrollingX() || root.scrollingY() ? '' : undefined}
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
          setContentEl(el as HTMLDivElement)
        },
      ]}
      class={resolvedClass()}
      style={resolvedStyle()}
    />
  )
}

export namespace ScrollAreaContent {
  export type State = ScrollAreaContentState
  export type Props = ScrollAreaContentProps
}
