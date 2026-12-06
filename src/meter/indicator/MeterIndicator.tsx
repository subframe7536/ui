import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import type { MeterRootState } from '../root/MeterRoot'
import { useMeterRootContext } from '../root/MeterRootContext'

export interface MeterIndicatorState extends MeterRootState {}

export interface MeterIndicatorProps extends BaseUIComponentProps<'div', MeterIndicatorState> {}

/**
 * Visualizes the position of the value along the range.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
 */
export function MeterIndicator(props: MeterIndicatorProps): JSX.Element {
  const ctx = useMeterRootContext()
  const rest = omit(props, 'render', 'class', 'style')

  const mergedStyle = (): JSX.CSSProperties | string => {
    const pct = ctx.percentageValue()
    const baseStyle: JSX.CSSProperties = {
      'inset-inline-start': 0,
      height: 'inherit',
      width: `${pct}%`,
    }

    const userStyle = typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style
    if (typeof userStyle === 'string') {
      return `inset-inline-start: 0; height: inherit; width: ${pct}%; ${userStyle}`
    }
    return userStyle ? { ...baseStyle, ...userStyle } : baseStyle
  }

  return (
    <Render
      defaultTag="div"
      render={props.render}
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={mergedStyle()}
    />
  )
}

export namespace MeterIndicator {
  export type State = MeterIndicatorState
  export type Props = MeterIndicatorProps
}
