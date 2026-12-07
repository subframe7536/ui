import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { mergeGetterState } from '../../internals/utils'
import type { RadioRootState } from '../root/RadioRoot'
import { useRadioRootContext } from '../root/RadioRootContext'

export interface RadioIndicatorState extends RadioRootState {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface RadioIndicatorProps extends BaseUIComponentProps<'span', RadioIndicatorState> {
  /**
   * Whether to keep the element in the DOM when the radio is not checked.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the radio button is selected.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Radio](https://base-ui.com/react/components/radio-group)
 */
export function RadioIndicator(props: RadioIndicatorProps): JSX.Element {
  const rootState = useRadioRootContext()
  const rendered = () => rootState.checked
  const transition = createTransitionStatus({ open: rendered })
  const transitionRef = transition.createElementRef()

  const state: RadioIndicatorState = mergeGetterState(rootState, {
    get transitionStatus() {
      return transition.transitionStatus()
    },
  })

  const rest = omit(props, 'keepMounted', 'ref')

  return (
    <Show when={props.keepMounted || transition.mounted()}>
      <Render
        defaultTag="span"
        state={state}
        data-checked={state.checked}
        data-unchecked={!state.checked}
        data-disabled={state.disabled}
        data-readonly={state.readOnly}
        data-required={state.required}
        data-valid={state.valid === true}
        data-invalid={state.valid === false}
        data-dirty={state.dirty}
        data-touched={state.touched}
        data-filled={state.filled}
        data-focused={state.focused}
        data-starting-style={transition.transitionStatus() === 'starting'}
        data-ending-style={transition.transitionStatus() === 'ending'}
        {...rest}
        ref={[props.ref, transitionRef]}
      />
    </Show>
  )
}

export namespace RadioIndicator {
  export type State = RadioIndicatorState
  export type Props = RadioIndicatorProps
}
