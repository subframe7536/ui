import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { mergeGetterState } from '../../internals/utils'
import type { CheckboxRootState } from '../root/CheckboxRoot'
import { useCheckboxRootContext } from '../root/CheckboxRootContext'

export interface CheckboxIndicatorState extends CheckboxRootState {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface CheckboxIndicatorProps extends BaseUIComponentProps<
  'span',
  CheckboxIndicatorState
> {
  /**
   * Whether to keep the element in the DOM when the checkbox is not checked.
   * @default false
   */
  keepMounted?: boolean | undefined
}

/**
 * Indicates whether the checkbox is ticked.
 * Renders a `<span>` element.
 *
 * Documentation: [Base UI Checkbox](https://base-ui.com/react/components/checkbox)
 */
export function CheckboxIndicator(props: CheckboxIndicatorProps): JSX.Element {
  const rootState = useCheckboxRootContext()
  const rendered = () => rootState.checked || rootState.indeterminate
  const transition = createTransitionStatus({ open: rendered })
  const transitionRef = transition.createElementRef()

  const state: CheckboxIndicatorState = mergeGetterState(rootState, {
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
        data-checked={state.checked && !state.indeterminate}
        data-unchecked={!state.checked && !state.indeterminate}
        data-indeterminate={state.indeterminate}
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

export namespace CheckboxIndicator {
  export type State = CheckboxIndicatorState
  export type Props = CheckboxIndicatorProps
}
