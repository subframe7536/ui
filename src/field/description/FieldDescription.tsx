import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useLabelableContext } from '../../internals/labelable-provider'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createGetterState, createId } from '../../internals/utils'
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
  const { setMessageIds } = useLabelableContext()

  const defaultId = createId(() => props.id, 'field-description')
  const resolvedId = () => (props.id === '' ? '' : defaultId())
  const [el, setEl] = createSignal<HTMLElement>()

  const disabled = () => Boolean(fieldRootContext.disabled()) || fieldItemContext.disabled()

  const state = (): FieldDescriptionState => ({
    ...fieldRootContext.state(),
    disabled: disabled(),
  })

  createEffect(
    () => ({ node: el(), id: resolvedId(), render: props.render }),
    ({ node }) => {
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

  const rest = omit(props, 'render', 'class', 'style', 'id', 'ref')

  return (
    <Render
      defaultTag="p"
      render={props.render}
      state={createGetterState(state, [
        'disabled',
        'touched',
        'dirty',
        'valid',
        'filled',
        'focused',
      ])}
      data-disabled={disabled() ? '' : undefined}
      data-valid={fieldRootContext.valid() === true ? '' : undefined}
      data-invalid={fieldRootContext.valid() === false ? '' : undefined}
      data-touched={fieldRootContext.touched() ? '' : undefined}
      data-dirty={fieldRootContext.dirty() ? '' : undefined}
      data-filled={fieldRootContext.filled() ? '' : undefined}
      data-focused={fieldRootContext.focused() ? '' : undefined}
      {...rest}
      id={resolvedId()}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
    />
  )
}

export namespace FieldDescription {
  export type State = FieldDescriptionState
  export type Props = FieldDescriptionProps
}
