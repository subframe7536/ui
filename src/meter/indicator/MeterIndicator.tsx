import type { JSX } from '@solidjs/web'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  const baseStyle = (): JSX.CSSProperties => {
    const pct = ctx.percentageValue()
    const internalStyle: JSX.CSSProperties = {
      'inset-inline-start': 0,
      height: 'inherit',
      width: `${pct}%`,
    }

    return internalStyle
  }

  return <Render defaultTag="div" {...props} baseStyle={baseStyle()} />
}

export namespace MeterIndicator {
  export type State = MeterIndicatorState
  export type Props = MeterIndicatorProps
}
