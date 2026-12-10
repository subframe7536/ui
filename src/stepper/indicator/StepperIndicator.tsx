import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { StepperItemState } from '../item/StepperItem'
import { useStepperItemContext } from '../item/StepperItemContext'
import { useStepperRootContext } from '../root/StepperRootContext'

export interface StepperIndicatorState extends StepperItemState {}

export interface StepperIndicatorProps extends BaseUIComponentProps<
  'span',
  StepperIndicatorState
> {}

/**
 * Displays the step number, icon, or completion indicator inside a step item.
 * Renders a `<span>` element.
 */
export function StepperIndicator(props: StepperIndicatorProps): JSX.Element {
  const root = useStepperRootContext()
  const item = useStepperItemContext()

  const rest = omit(props, 'ref')

  return (
    <Render
      defaultTag="span"
      state={item.state}
      data-status={item.status()}
      data-active={item.active()}
      data-completed={item.completed()}
      data-invalid={item.invalid()}
      data-disabled={item.disabled()}
      data-orientation={root.orientation()}
      {...rest}
      ref={props.ref}
    />
  )
}

export namespace StepperIndicator {
  export type State = StepperIndicatorState
  export type Props = StepperIndicatorProps
}
