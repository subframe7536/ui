import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState } from '../../internals/utils'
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
  const rendered = () => rootState().checked
  const transition = createTransitionStatus({ open: rendered })

  const [indicatorEl, setIndicatorEl] = createSignal<HTMLElement | null>(null)

  createEffect(indicatorEl, (el) => {
    if (!el) {
      return
    }
    return transition.registerElement(el)
  })

  const state = (): RadioIndicatorState => ({
    ...rootState(),
    transitionStatus: transition.transitionStatus(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'keepMounted', 'ref')

  return (
    <Show when={props.keepMounted || transition.mounted()}>
      <Render
        defaultTag="span"
        render={props.render}
        state={createGetterState(state, [
          'disabled',
          'touched',
          'dirty',
          'valid',
          'filled',
          'focused',
          'checked',
          'readOnly',
          'required',
          'transitionStatus',
        ])}
        data-checked={state().checked ? '' : undefined}
        data-unchecked={state().checked ? undefined : ''}
        data-disabled={state().disabled ? '' : undefined}
        data-readonly={state().readOnly ? '' : undefined}
        data-required={state().required ? '' : undefined}
        data-valid={state().valid === true ? '' : undefined}
        data-invalid={state().valid === false ? '' : undefined}
        data-dirty={state().dirty ? '' : undefined}
        data-touched={state().touched ? '' : undefined}
        data-filled={state().filled ? '' : undefined}
        data-focused={state().focused ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        ref={[props.ref, (el) => setIndicatorEl(el as HTMLElement)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </Show>
  )
}

export namespace RadioIndicator {
  export type State = RadioIndicatorState
  export type Props = RadioIndicatorProps
}
