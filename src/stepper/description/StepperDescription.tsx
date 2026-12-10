import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { StepperItemState } from '../item/StepperItem'
import { useStepperItemContext } from '../item/StepperItemContext'

export interface StepperDescriptionState extends StepperItemState {}

export interface StepperDescriptionProps extends BaseUIComponentProps<
  'span',
  StepperDescriptionState
> {}

/**
 * Displays supporting text or a subtitle for a step.
 * Renders a `<span>` element.
 */
export function StepperDescription(props: StepperDescriptionProps): JSX.Element {
  const item = useStepperItemContext()

  const rest = omit(props, 'ref')

  return <Render defaultTag="span" state={item.state} {...rest} ref={props.ref} />
}

export namespace StepperDescription {
  export type State = StepperDescriptionState
  export type Props = StepperDescriptionProps
}
