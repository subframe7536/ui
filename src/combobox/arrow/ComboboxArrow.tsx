import type { JSX } from '@solidjs/web'

import { createElementSetterRef } from '../../internals/element-ref'
import { getFloatingArrowStyles } from '../../internals/overlay/floating'
import { Render } from '../../internals/render'
import type { Align, BaseUIComponentProps, Side } from '../../internals/types'
import { useComboboxPositionerContext } from '../positioner/ComboboxPositionerContext'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxArrowState extends Record<string, unknown> {
  /**
   * Whether the popup is currently open.
   */
  open: boolean
  /**
   * Indicates which side the popup is positioned relative to the trigger.
   */
  side: Side
  /**
   * Indicates how the popup is aligned relative to the specified side.
   */
  align: Align
  /**
   * Whether the arrow cannot be centered on the anchor.
   */
  uncentered: boolean
}

export interface ComboboxArrowProps extends BaseUIComponentProps<'div', ComboboxArrowState> {}

/**
 * Displays an element positioned against the combobox anchor.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxArrow(props: ComboboxArrowProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const posCtx = useComboboxPositionerContext()

  const arrowRef = createElementSetterRef(posCtx.setArrowElement)
  const uncentered = () => Boolean(posCtx.arrowData()?.centerOffset)

  const state: ComboboxArrowState = {
    get open() {
      return ctx.open()
    },
    get side() {
      return posCtx.side()
    },
    get align() {
      return posCtx.align()
    },
    get uncentered() {
      return uncentered()
    },
  }

  return (
    <Render
      defaultTag="div"
      state={state}
      aria-hidden="true"
      data-open={ctx.open()}
      data-closed={!ctx.open()}
      data-side={posCtx.side()}
      data-align={posCtx.align()}
      data-uncentered={uncentered()}
      baseStyle={getFloatingArrowStyles(posCtx.arrowData())}
      {...props}
      ref={[props.ref, arrowRef]}
    />
  )
}

export namespace ComboboxArrow {
  export type State = ComboboxArrowState
  export type Props = ComboboxArrowProps
}
