import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import type { StepperItemState } from '../item/StepperItem'
import { useStepperItemContext } from '../item/StepperItemContext'

export interface StepperTitleState extends StepperItemState {}

export interface StepperTitleProps extends BaseUIComponentProps<'span', StepperTitleState> {}

/**
 * Displays the heading or label for a step.
 * Renders a `<span>` element.
 */
export function StepperTitle(props: StepperTitleProps): JSX.Element {
  const item = useStepperItemContext()

  const rest = omit(props, 'ref')

  return <Render defaultTag="span" state={item.state} {...rest} ref={props.ref} />
}

export namespace StepperTitle {
  export type State = StepperTitleState
  export type Props = StepperTitleProps
}
