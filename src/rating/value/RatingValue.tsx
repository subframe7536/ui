import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { RatingRootState } from '../root/RatingRoot'
import { useRatingRootContext } from '../root/RatingRootContext'

export interface RatingValueState extends RatingRootState {}

export interface RatingValueProps extends Omit<
  BaseUIComponentProps<'output', RatingValueState>,
  'children'
> {
  /**
   * Custom render function or static children for displaying the current rating value.
   * When omitted, renders the numeric rating value as text.
   */
  children?: JSX.Element | ((value: number, state: RatingValueState) => JSX.Element) | undefined
}

/**
 * Displays the current rating value as text or via a custom render callback.
 * Renders an `<output>` element.
 */
export function RatingValue(props: RatingValueProps): JSX.Element {
  const { state } = useRatingRootContext()

  const renderedChildren = (): JSX.Element => {
    if (typeof props.children === 'function') {
      return props.children(state.value, state)
    }
    if (props.children !== undefined) {
      return props.children
    }
    return String(state.value)
  }

  const rest = omit(props, 'aria-live', 'children')

  return (
    <Render
      defaultTag="output"
      state={state}
      aria-live={props['aria-live'] ?? 'off'}
      data-orientation={state.orientation}
      data-disabled={state.disabled}
      data-readonly={state.readOnly}
      data-required={state.required}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
    >
      {renderedChildren()}
    </Render>
  )
}

export namespace RatingValue {
  export type State = RatingValueState
  export type Props = RatingValueProps
}
