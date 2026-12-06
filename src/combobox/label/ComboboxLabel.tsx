import type { JSX } from '@solidjs/web'
import { createEffect, omit, untrack } from 'solid-js'

import { composeHandlers } from '../../internals/events'
import { useFieldRootContext } from '../../internals/field-root-context'
import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { createId, mergeGetterState } from '../../internals/utils'
import { useComboboxRootContext } from '../root/ComboboxRootContext'

export interface ComboboxLabelState extends Record<string, unknown> {
  disabled: boolean
  valid: boolean | null
  touched: boolean
  dirty: boolean
  filled: boolean
  focused: boolean
}

export interface ComboboxLabelProps extends BaseUIComponentProps<'label', ComboboxLabelState> {}

/**
 * An accessible label that is automatically associated with the combobox input or trigger.
 * Renders a `<label>` element.
 *
 * Documentation: [Base UI Combobox](https://base-ui.com/react/components/combobox)
 */
export function ComboboxLabel(props: ComboboxLabelProps): JSX.Element {
  const ctx = useComboboxRootContext()
  const field = useFieldRootContext(true)
  const id = createId(() => props.id, 'combobox-label')
  const state: ComboboxLabelState = mergeGetterState(field.state, {
    get disabled() {
      return ctx.disabled()
    },
  })

  createEffect(id, (labelId) => {
    ctx.setLabelId(labelId)
    return () => {
      if (untrack(ctx.labelId) === labelId) {
        ctx.setLabelId(undefined)
      }
    }
  })

  const rest = omit(props, 'id', 'onClick')

  return (
    <Render
      defaultTag="label"
      state={state}
      id={id()}
      for={ctx.id()}
      {...rest}
      onClick={composeHandlers(props.onClick, () => {
        if (!untrack(ctx.disabled)) {
          const input = untrack(ctx.inputElement)
          if (input && !untrack(ctx.inputInsidePopup)) {
            input.focus()
          } else {
            untrack(ctx.triggerElement)?.focus()
          }
        }
      })}
    />
  )
}

export namespace ComboboxLabel {
  export type State = ComboboxLabelState
  export type Props = ComboboxLabelProps
}
