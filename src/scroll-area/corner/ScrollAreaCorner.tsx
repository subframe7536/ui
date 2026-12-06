import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useScrollAreaRootContext } from '../root/ScrollAreaRootContext'
import { mergeStyles } from '../utils/getOffset'

export interface ScrollAreaCornerState extends Record<string, unknown> {}

export interface ScrollAreaCornerProps extends BaseUIComponentProps<'div', ScrollAreaCornerState> {}

/**
 * A small rectangular area that appears at the intersection of horizontal and vertical scrollbars.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area)
 */
export function ScrollAreaCorner(props: ScrollAreaCornerProps): JSX.Element {
  const root = useScrollAreaRootContext()

  const [cornerEl, setCornerEl] = createSignal<HTMLDivElement | null>(null)
  const shouldRender = (): boolean => !root.hiddenState().corner

  createEffect(
    () => ({
      el: cornerEl(),
      rendered: shouldRender(),
    }),
    ({ el, rendered }) => {
      if (!el || !rendered) {
        return
      }

      root.cornerRef.current = el

      return () => {
        if (root.cornerRef.current === el) {
          root.cornerRef.current = null
        }
      }
    },
  )

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const size = root.cornerSize()
    const baseStyle: JSX.CSSProperties = {
      position: 'absolute',
      bottom: 0,
      'inset-inline-end': 0,
      width: `${size.width}px`,
      height: `${size.height}px`,
    }
    const userStyle = typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style
    return mergeStyles(baseStyle, userStyle)
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Show when={shouldRender()}>
      <Render
        defaultTag="div"
        render={props.render}
        aria-hidden="true"
        {...rest}
        ref={[
          props.ref,
          (el) => {
            setCornerEl(el as HTMLDivElement)
          },
        ]}
        class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
        style={resolvedStyle()}
      />
    </Show>
  )
}

export namespace ScrollAreaCorner {
  export type State = ScrollAreaCornerState
  export type Props = ScrollAreaCornerProps
}
