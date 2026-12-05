import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { For, Show, createEffect, createMemo, createSignal, omit, untrack } from 'solid-js'

import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useFormContext } from '../../internals/form-context'
import { useLabelableContext } from '../../internals/labelable-provider'
import { createTransitionStatus } from '../../internals/transition-status'
import type { TransitionStatus } from '../../internals/transition-status'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'
import { createId } from '../../internals/utils'

export interface FieldErrorState extends FieldRootState, Record<string, unknown> {
  /**
   * The transition status of the component.
   */
  transitionStatus: TransitionStatus
}

export interface FieldErrorProps extends BaseUIComponentProps<'div', FieldErrorState> {
  /**
   * Determines whether to show the error message according to the field's ValidityState.
   * Specifying `true` will always show the error message.
   */
  match?: boolean | keyof ValidityState | undefined
  /**
   * Whether to force showing the error message regardless of field validity or disabled state.
   * @default false
   */
  forceShow?: boolean | undefined
}

/**
 * An error message displayed if the field control fails validation.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldError(props: FieldErrorProps): JSX.Element {
  const { validityData, state: fieldState, name } = useFieldRootContext(false)
  const { setMessageIds } = useLabelableContext()
  const { errors } = useFormContext()

  const defaultId = createId(() => props.id, 'field-error')
  const resolvedId = () => (props.id === '' ? '' : defaultId())
  const [el, setEl] = createSignal<HTMLElement>()

  const formError = () => {
    const fieldName = name()
    const formErrors = errors()
    return fieldName && Object.hasOwn(formErrors, fieldName) ? formErrors[fieldName] : null
  }

  const hasFormError = () => {
    const err = formError()
    return Boolean(Array.isArray(err) ? err.length : err)
  }

  const hasSpecificMatch = () => typeof props.match === 'string'

  const rendered = createMemo(() => {
    if (props.forceShow || props.match === true) {
      return true
    }
    if (fieldState().disabled) {
      return false
    }
    if (hasSpecificMatch()) {
      return Boolean(validityData().state[props.match as keyof ValidityState])
    }
    return (
      hasFormError() ||
      (props.children !== undefined ? fieldState().valid === false : Boolean(validityData().error))
    )
  })

  const transition = createTransitionStatus({ open: rendered })

  createEffect(el, (node) => {
    if (!node) {
      return
    }
    return transition.registerElement(node)
  })

  createEffect(
    () => ({ isRendered: rendered(), node: el(), id: resolvedId(), render: props.render }),
    ({ isRendered, node }) => {
      if (!isRendered) {
        return
      }
      const domId = node?.getAttribute('id') || undefined
      if (!domId) {
        return
      }

      setMessageIds((prev) => (prev.includes(domId) ? prev : [...prev, domId]))

      return () => {
        setMessageIds((prev) => prev.filter((item) => item !== domId))
      }
    },
  )

  const resolvedError = createMemo<string | Array<string> | null | undefined>(() => {
    const vd = validityData()
    if (!hasSpecificMatch() && hasFormError()) {
      return formError()
    }
    if (vd.errors.length > 1) {
      return vd.errors
    }
    return vd.error
  })

  const [lastError, setLastError] = createSignal<string | Array<string> | null | undefined>(
    untrack(resolvedError),
  )

  createEffect(
    () => ({ isRendered: rendered(), err: resolvedError() }),
    ({ isRendered, err }) => {
      if (isRendered) {
        setLastError(err)
      }
    },
  )

  const displayError = () => (rendered() ? resolvedError() : lastError())

  const state = (): FieldErrorState => ({
    ...fieldState(),
    transitionStatus: transition.transitionStatus(),
  })

  const rest = omit(
    props,
    'render',
    'id',
    'class',
    'style',
    'match',
    'forceShow',
    'children',
    'ref',
  )

  const renderErrorMessage = (): JSX.Element => {
    if (props.children !== undefined) {
      return props.children
    }
    const err = displayError()
    if (Array.isArray(err)) {
      if (err.length > 1) {
        return (
          <ul>
            <For each={err}>{(message) => <li>{message}</li>}</For>
          </ul>
        )
      }
      return err[0]
    }
    return err ?? undefined
  }

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldErrorState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <div {...(p as ElementPropsOf<'div'>)} />
  }

  return (
    <Show when={transition.mounted()}>
      <Render
        data-disabled={fieldState().disabled ? '' : undefined}
        data-valid={fieldState().valid === true ? '' : undefined}
        data-invalid={fieldState().valid === false ? '' : undefined}
        data-touched={fieldState().touched ? '' : undefined}
        data-dirty={fieldState().dirty ? '' : undefined}
        data-filled={fieldState().filled ? '' : undefined}
        data-focused={fieldState().focused ? '' : undefined}
        data-starting-style={transition.transitionStatus() === 'starting' ? '' : undefined}
        data-ending-style={transition.transitionStatus() === 'ending' ? '' : undefined}
        {...rest}
        id={resolvedId()}
        ref={[props.ref, (node) => setEl(node)]}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      >
        {renderErrorMessage()}
      </Render>
    </Show>
  )
}

export namespace FieldError {
  export type State = FieldErrorState
  export type Props = FieldErrorProps
}
