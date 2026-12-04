import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { useLabel } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

export interface FieldLabelState extends FieldRootState, Record<string, unknown> {}

export interface FieldLabelProps extends BaseUIComponentProps<'label', FieldLabelState> {
  /**
   * Whether the component renders a native `<label>` element when replacing it via the `render` prop.
   * Set to `false` if the rendered element is not a label (e.g. `<div>`).
   * @default true
   */
  nativeLabel?: boolean | undefined
}

/**
 * An accessible label that is automatically associated with the field control.
 * Renders a `<label>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldLabel(props: FieldLabelProps): JSX.Element {
  const fieldRoot = useFieldRootContext(false)
  const state = (): FieldLabelState => fieldRoot.state() as FieldLabelState
  const labelProps = useLabel({
    id: () => (typeof props.id === 'string' ? props.id : undefined),
    native: () => props.nativeLabel ?? true,
  })
  const rest = omit(
    props,
    'render',
    'class',
    'style',
    'id',
    'nativeLabel',
    'onMouseDown',
    'onClick',
    'onPointerDown',
  )

  const Render = (p: RenderElementProps<'label'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldLabelState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <label {...(p as ElementPropsOf<'label'>)} />
  }

  return (
    <Render
      id={labelProps.id}
      for={labelProps.for}
      data-disabled={state().disabled ? '' : undefined}
      data-valid={state().valid === true ? '' : undefined}
      data-invalid={state().valid === false ? '' : undefined}
      data-touched={state().touched ? '' : undefined}
      data-dirty={state().dirty ? '' : undefined}
      data-filled={state().filled ? '' : undefined}
      data-focused={state().focused ? '' : undefined}
      {...rest}
      class={typeof props.class === 'function' ? props.class(state()) : props.class}
      style={typeof props.style === 'function' ? props.style(state()) : props.style}
      onMouseDown={composeHandlers(props.onMouseDown, (e) => labelProps.onMouseDown?.(e))}
      onClick={composeHandlers(props.onClick, (e) => labelProps.onClick?.(e))}
      onPointerDown={composeHandlers(props.onPointerDown, (e) => labelProps.onPointerDown?.(e))}
    />
  )
}

export namespace FieldLabel {
  export type State = FieldLabelState
  export type Props = FieldLabelProps
}
