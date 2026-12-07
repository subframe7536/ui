import type { JSX } from '@solidjs/web'
import { createSignal, omit } from 'solid-js'

import { useFieldMessageId, useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId, mergeGetterState } from '../../internals/utils'
import { useFieldItemContext } from '../item/FieldItemContext'

export interface FieldDescriptionState extends FieldRootState, Record<string, unknown> {}

export interface FieldDescriptionProps extends BaseUIComponentProps<'p', FieldDescriptionState> {}

/**
 * A paragraph with additional information about the field.
 * Renders a `<p>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldDescription(props: FieldDescriptionProps): JSX.Element {
  const fieldRootContext = useFieldRootContext(false)
  const fieldItemContext = useFieldItemContext()

  const defaultId = createId(() => props.id, 'field-description')
  const resolvedId = () => (props.id === '' ? '' : defaultId())
  const [el, setEl] = createSignal<HTMLElement>()

  const disabled = () => Boolean(fieldRootContext.disabled()) || fieldItemContext.disabled()

  const state: FieldDescriptionState = mergeGetterState(fieldRootContext.state, {
    get disabled() {
      return disabled()
    },
  })

  useFieldMessageId(el, resolvedId, undefined, () => props.render)

  const rest = omit(props, 'id', 'ref')

  return (
    <Render
      defaultTag="p"
      state={state}
      data-disabled={disabled()}
      data-valid={state.valid === true}
      data-invalid={state.valid === false}
      data-touched={state.touched}
      data-dirty={state.dirty}
      data-filled={state.filled}
      data-focused={state.focused}
      {...rest}
      id={resolvedId()}
      ref={[props.ref, (node) => setEl(node)]}
    />
  )
}

export namespace FieldDescription {
  export type State = FieldDescriptionState
  export type Props = FieldDescriptionProps
}
