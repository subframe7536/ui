import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { LabelableProvider } from '../../internals/labelable-provider'
import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

import { FieldItemContextProvider } from './FieldItemContext'

export interface FieldItemState extends FieldRootState, Record<string, unknown> {}

export interface FieldItemProps extends BaseUIComponentProps<'div', FieldItemState> {
  /**
   * Whether the wrapped control should ignore user interaction.
   * The `disabled` prop on `<Field.Root>` takes precedence over this.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Groups individual items in a checkbox group or radio group with a label and description.
 * Renders a `<div>` element.
 *
 * Documentation: [Base UI Field](https://base-ui.com/react/components/field)
 */
export function FieldItem(props: FieldItemProps): JSX.Element {
  const fieldRoot = useFieldRootContext(false)
  const disabled = (): boolean => Boolean(fieldRoot.disabled()) || Boolean(props.disabled)

  const state = (): FieldItemState => ({
    ...fieldRoot.state(),
    disabled: disabled(),
  })

  const rest = omit(props, 'render', 'class', 'style', 'disabled')

  const Render = (p: RenderElementProps<'div'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldItemState) => JSX.Element)(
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
    <LabelableProvider>
      <FieldItemContextProvider value={{ disabled }}>
        <Render
          data-disabled={disabled() ? '' : undefined}
          data-valid={state().valid === true ? '' : undefined}
          data-invalid={state().valid === false ? '' : undefined}
          data-touched={state().touched ? '' : undefined}
          data-dirty={state().dirty ? '' : undefined}
          data-filled={state().filled ? '' : undefined}
          data-focused={state().focused ? '' : undefined}
          {...rest}
          class={typeof props.class === 'function' ? props.class(state()) : props.class}
          style={typeof props.style === 'function' ? props.style(state()) : props.style}
        />
      </FieldItemContextProvider>
    </LabelableProvider>
  )
}

export namespace FieldItem {
  export type State = FieldItemState
  export type Props = FieldItemProps
}
