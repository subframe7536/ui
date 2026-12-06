import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { usePreviewCardPositionerContext } from '../positioner/PreviewCardPositionerContext'
import { usePreviewCardRootContext } from '../root/PreviewCardRootContext'

export interface PreviewCardArrowState extends Record<string, unknown> {
  /**
   * Whether the preview card is currently open.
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
}

export interface PreviewCardArrowProps extends BaseUIComponentProps<'div', PreviewCardArrowState> {}

/**
 * Displays an element positioned against the preview card anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Preview Card](https://base-ui.com/react/components/preview-card)
 */
export function PreviewCardArrow(props: PreviewCardArrowProps): JSX.Element {
  const ctx = usePreviewCardRootContext()
  const positioner = usePreviewCardPositionerContext()

  const baseStyle = (): JSX.CSSProperties => {
    const arrowStyles = positioner.arrowStyles()
    return {
      ...arrowStyles,
    }
  }

  const rest = omit(props, 'ref')

  const state: PreviewCardArrowState = {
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
  }

  return (
    <Render
      defaultTag="div"
      state={state}
      aria-hidden="true"
      data-open={ctx.open() ? '' : undefined}
      data-closed={ctx.open() ? undefined : ''}
      data-side={positioner.side()}
      data-align={positioner.align()}
      data-uncentered={positioner.arrowUncentered() ? '' : undefined}
      {...rest}
      ref={[props.ref, positioner.arrowRef]}
      baseStyle={baseStyle()}
    />
  )
}

export namespace PreviewCardArrow {
  export type State = PreviewCardArrowState
  export type Props = PreviewCardArrowProps
}
