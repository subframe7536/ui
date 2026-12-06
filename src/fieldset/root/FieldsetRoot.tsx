import type { JSX } from '@solidjs/web'
import { createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'

import { FieldsetRootProvider, useFieldsetRootContext } from './FieldsetRootContext'
import type { FieldsetRootContextValue } from './FieldsetRootContext'

export interface FieldsetRootState extends Record<string, unknown> {
  /**
   * Whether the component should ignore user interaction.
   */
  disabled: boolean
}

export interface FieldsetRootProps extends BaseUIComponentProps<'fieldset', FieldsetRootState> {
  /**
   * Whether the fieldset is disabled.
   * @default false
   */
  disabled?: boolean | undefined
}

/**
 * Groups a shared legend with related form controls.
 * Renders a `<fieldset>` element.
 *
 * Documentation: [Base UI Fieldset](https://base-ui.com/react/components/fieldset)
 */
export function FieldsetRoot(props: FieldsetRootProps): JSX.Element {
  const parentFieldset = useFieldsetRootContext(true)
  const [legendId, setLegendId] = createSignal<string | undefined>(undefined)

  const disabled = (): boolean => Boolean(props.disabled) || Boolean(parentFieldset?.disabled())

  const state: FieldsetRootState = {
    get disabled() {
      return disabled()
    },
  }

  const contextValue: FieldsetRootContextValue = {
    legendId,
    setLegendId,
    disabled,
  }

  const rest = omit(props, 'render', 'class', 'style', 'disabled', 'aria-labelledby')

  return (
    <FieldsetRootProvider value={contextValue}>
      <Render
        defaultTag="fieldset"
        render={props.render}
        state={state}
        disabled={disabled()}
        aria-labelledby={props['aria-labelledby'] ?? legendId()}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state) : props.class}
        style={typeof props.style === 'function' ? props.style(state) : props.style}
      />
    </FieldsetRootProvider>
  )
}

export namespace FieldsetRoot {
  export type State = FieldsetRootState
  export type Props = FieldsetRootProps
}
