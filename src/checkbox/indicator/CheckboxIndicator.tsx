import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { Show, createEffect, createSignal, omit, untrack } from 'solid-js'

import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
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
  const rendered = () => rootState().checked || rootState().indeterminate
  const transition = createTransitionStatus({ open: rendered })

  const [indicatorEl, setIndicatorEl] = createSignal<HTMLElement | null>(null)

  createEffect(indicatorEl, (el) => {
    if (!el) {
      return
    }
    return transition.registerElement(el)
  })

  const state = (): CheckboxIndicatorState => ({
    ...rootState(),
    transitionStatus: transition.transitionStatus(),
  })

  const renderState: CheckboxIndicatorState = {
    get checked() {
      return rootState().checked
    },
    get indeterminate() {
      return rootState().indeterminate
    },
    get disabled() {
      return rootState().disabled
    },
    get readOnly() {
      return rootState().readOnly
    },
    get required() {
      return rootState().required
    },
    get valid() {
      return rootState().valid
    },
    get dirty() {
      return rootState().dirty
    },
    get touched() {
      return rootState().touched
    },
    get filled() {
      return rootState().filled
    },
    get focused() {
      return rootState().focused
    },
    get transitionStatus() {
      return transition.transitionStatus()
    },
  }

  const rest = omit(props, 'render', 'class', 'style', 'keepMounted', 'ref')

  const Render = (p: RenderElementProps<'span'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: CheckboxIndicatorState) => JSX.Element)(
          p as Record<string, unknown>,
          renderState,
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <span {...(p as ElementPropsOf<'span'>)} />
  }

  return (
    <Show when={props.keepMounted || transition.mounted()}>
      <Render
        data-checked={state().checked && !state().indeterminate ? '' : undefined}
        data-unchecked={!state().checked && !state().indeterminate ? '' : undefined}
        data-indeterminate={state().indeterminate ? '' : undefined}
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

export namespace CheckboxIndicator {
  export type State = CheckboxIndicatorState
  export type Props = CheckboxIndicatorProps
}
