import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps, NativeClassValue } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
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

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={createGetterState(root.viewportState, [
        'scrolling',
        'hasOverflowX',
        'hasOverflowY',
        'overflowXStart',
        'overflowXEnd',
        'overflowYStart',
        'overflowYEnd',
        'cornerHidden',
      ])}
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
