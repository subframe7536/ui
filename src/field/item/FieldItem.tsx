import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { useFieldRootContext } from '../../internals/field-root-context'
import type { FieldRootState } from '../../internals/field-root-context'
import { LabelableProvider } from '../../internals/labelable-provider'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { mergeGetterState } from '../../internals/utils'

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

  const state: FieldItemState = mergeGetterState(fieldRoot.state, {
    get disabled() {
      return disabled()
    },
  })

  const rest = omit(props, 'disabled')

  return (
    <LabelableProvider>
      <FieldItemContextProvider value={{ disabled }}>
        <Render
          defaultTag="div"
          state={state}
          data-disabled={disabled() ? '' : undefined}
          data-valid={state.valid === true ? '' : undefined}
          data-invalid={state.valid === false ? '' : undefined}
          data-touched={state.touched ? '' : undefined}
          data-dirty={state.dirty ? '' : undefined}
          data-filled={state.filled ? '' : undefined}
          data-focused={state.focused ? '' : undefined}
          {...rest}
        />
      </FieldItemContextProvider>
    </LabelableProvider>
  )
}

export namespace FieldItem {
  export type State = FieldItemState
  export type Props = FieldItemProps
}
