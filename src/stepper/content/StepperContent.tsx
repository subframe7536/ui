import type { JSX } from '@solidjs/web'
import { Show, omit, onSettled, untrack } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId } from '../../internals/utils'
import type { StepperRootOrientation, StepperStatus, StepperValue } from '../root/StepperRoot'
import { useStepperRootContext } from '../root/StepperRootContext'

export interface StepperContentState extends Record<string, unknown> {
  /**
   * Whether the content panel is currently hidden.
   */
  hidden: boolean
  /**
   * The component orientation.
   */
  orientation: StepperRootOrientation
  /**
   * The current status of the corresponding step.
   */
  status: StepperStatus
  /**
   * Whether the corresponding step is currently active.
   */
  active: boolean
}

export interface StepperContentProps extends Omit<
  BaseUIComponentProps<'div', StepperContentState>,
  'value'
> {
  /**
   * The value of the step this content panel corresponds to.
   */
  value: StepperValue
  /**
   * Whether to keep the HTML element mounted in the DOM while the panel is hidden.
   * @default false
   */
  keepMounted?: boolean | undefined
}

function StepperContentMountTracker(props: {
  register: () => () => void
  children: JSX.Element
}): JSX.Element {
  onSettled(() => props.register())
  return <>{props.children}</>
}

/**
 * A content panel displayed when the corresponding step is active.
 * Renders a `<div>` element with `role="region"`.
 */
export function StepperContent(props: StepperContentProps): JSX.Element {
  const root = useStepperRootContext()

  const id = createId(
    () => props.id ?? `${root.id()}-content-${String(props.value)}`,
    'stepper-content',
  )
  const active = (): boolean => Object.is(props.value, root.value())
  const hidden = (): boolean => !active()
  const keepMounted = (): boolean => Boolean(props.keepMounted)
  const shouldRender = (): boolean => keepMounted() || active()
  const status = (): StepperStatus => root.getStatusByValue(props.value)

  const state: StepperContentState = {
    get hidden() {
      return hidden()
    },
    get orientation() {
      return root.orientation()
    },
    get status() {
      return status()
    },
    get active() {
      return active()
    },
  }

  const rest = omit(props, 'value', 'keepMounted', 'id', 'ref')

  return (
    <Show when={shouldRender()}>
      <StepperContentMountTracker
        register={() =>
          root.registerMountedContent(
            untrack(() => props.value),
            untrack(id),
          )
        }
      >
        <Render
          defaultTag="div"
          state={state}
          role="region"
          id={id()}
          aria-labelledby={root.getTriggerIdByValue(props.value)}
          hidden={hidden()}
          data-hidden={hidden()}
          data-status={status()}
          data-active={active()}
          data-orientation={root.orientation()}
          {...rest}
          ref={props.ref}
        />
      </StepperContentMountTracker>
    </Show>
  )
}

export namespace StepperContent {
  export type State = StepperContentState
  export type Props = StepperContentProps
}
