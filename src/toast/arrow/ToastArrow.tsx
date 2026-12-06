import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useToastPositionerContext } from '../positioner/ToastPositionerContext'

export interface ToastArrowState extends Record<string, unknown> {
  /**
   * The side of the anchor the component is placed on.
   */
  side: Side
  /**
   * The alignment of the component relative to the anchor.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface ToastArrowProps extends BaseUIComponentProps<'div', ToastArrowState> {}

/**
 * Displays an element positioned against the toast anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Toast](https://base-ui.com/react/components/toast)
 */
export function ToastArrow(props: ToastArrowProps): JSX.Element {
  const positioner = useToastPositionerContext()
  const [el, setEl] = createSignal<HTMLElement | undefined>(undefined)

  createEffect(el, (node) => {
    positioner.setArrowElement(node)
    return () => {
      positioner.setArrowElement(undefined)
    }
  })

  const state = (): ToastArrowState => ({
    side: positioner.side(),
    align: positioner.align(),
    uncentered: positioner.arrowUncentered(),
  })

  const renderState: ToastArrowState = {
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get uncentered() {
      return positioner.arrowUncentered()
    },
  }

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const arrowStyles = positioner.arrowStyles()
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      return `position:absolute;${userStyle}`
    }
    return {
      ...arrowStyles,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      state={renderState}
      aria-hidden="true"
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-uncentered={positioner.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, (node) => setEl(node as HTMLElement)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace ToastArrow {
  export type State = ToastArrowState
  export type Props = ToastArrowProps
}
