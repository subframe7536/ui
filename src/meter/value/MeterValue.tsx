import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import type { MeterRootState } from '../root/MeterRoot'
import { useMeterRootContext } from '../root/MeterRootContext'

export interface MeterValueState extends MeterRootState {}

export interface MeterValueProps extends Omit<
  BaseUIComponentProps<'span', MeterValueState>,
  'children'
> {
  children?: null | ((formattedValue: string, value: number) => JSX.Element) | undefined
}

/**
 * A text element displaying the current value.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Meter](https://base-ui.com/react/components/meter)
 */
export function MeterValue(props: MeterValueProps): JSX.Element {
  const ctx = useMeterRootContext()
  const rest = omit(props, 'render', 'class', 'style', 'children')

  const content = (): JSX.Element =>
    typeof props.children === 'function'
      ? props.children(ctx.formattedValue(), ctx.value())
      : ctx.formattedValue()

  return (
    <Render
      defaultTag="span"
      render={props.render}
      aria-hidden="true"
      {...rest}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style}
    >
      {content()}
    </Render>
  )
}

export namespace MeterValue {
  export type State = MeterValueState
  export type Props = MeterValueProps
}
