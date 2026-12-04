import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  Align,
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
  Side,
} from '../../internals/types'

import { useTooltipPositionerContext } from '../positioner/TooltipPositionerContext'
import { useTooltipRootContext } from '../root/TooltipRootContext'
import type { TooltipInstantType } from '../root/TooltipRootContext'

export interface TooltipArrowState extends Record<string, unknown> {
  /**
   * Whether the tooltip is currently open.
   */
  open: boolean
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
  /**
   * Whether transitions should be skipped.
   */
  instant: TooltipInstantType
}

export interface TooltipArrowProps extends BaseUIComponentProps<'div', TooltipArrowState> {}

/**
 * Displays an element positioned against the tooltip anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Tooltip](https://base-ui.com/react/components/tooltip)
 */
export function TooltipArrow(props: TooltipArrowProps): JSX.Element {
  const ctx = useTooltipRootContext()
  const positioner = useTooltipPositionerContext()

  const state = (): TooltipArrowState => ({
    open: ctx.open(),
    side: positioner.side(),
    align: positioner.align(),
    uncentered: positioner.arrowUncentered(),
    instant: ctx.instantType(),
  })

  const resolvedStyle = (): JSX.CSSProperties | string => {
    const arrowStyles = positioner.arrowStyles()
    const userStyle = typeof props.style === 'function' ? props.style(state()) : props.style
    if (typeof userStyle === 'string') {
      const base = Object.entries(arrowStyles)
        .map(([k, v]) => `${k}:${v}`)
        .join(';')
      return `${base};${userStyle}`
    }
    return {
      ...arrowStyles,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  const reactiveState: TooltipArrowState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return positioner.side()
    },
    get align() {
      return positioner.align()
    },
    get uncentered() {
      return positioner.arrowUncentered()
    },
    get instant() {
      return ctx.instantType()
    },
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: TooltipArrowState) => JSX.Element)(
          p as Record<string, unknown>,
          reactiveState,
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
      aria-hidden="true"
      data-open={ctx.open() ? '' : undefined}
      data-closed={ctx.open() ? undefined : ''}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-uncentered={positioner.arrowUncentered() ? '' : undefined}
      data-instant={ctx.instantType()}
      {...rest}
      ref={[props.ref, positioner.arrowRef]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace TooltipArrow {
  export type State = TooltipArrowState
  export type Props = TooltipArrowProps
}
