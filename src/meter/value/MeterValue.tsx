import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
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
  const rest = omit(props, 'children')

  const content = (): JSX.Element =>
    typeof props.children === 'function'
      ? props.children(ctx.formattedValue(), ctx.value())
      : ctx.formattedValue()

  return (
    <Render defaultTag="span" aria-hidden="true" {...rest}>
      {content()}
    </Render>
  )
}

export namespace MeterValue {
  export type State = MeterValueState
  export type Props = MeterValueProps
}
