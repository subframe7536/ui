import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { createSignal, omit, untrack } from 'solid-js'

import type {
  BaseUIComponentProps,
  ElementPropsOf,
  IntrinsicElementTag,
  RenderElementProps,
} from '../../internals/types'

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

  const state = (): FieldsetRootState => ({
    disabled: disabled(),
  })

  const contextValue: FieldsetRootContextValue = {
    legendId,
    setLegendId,
    disabled,
  }

  const rest = omit(props, 'render', 'class', 'style', 'disabled', 'aria-labelledby')

  const Render = (p: RenderElementProps<'fieldset'>): JSX.Element => {
    if (typeof props.render === 'function') {
      return untrack(() =>
        (props.render as (p: Record<string, unknown>, s: FieldsetRootState) => JSX.Element)(
          p as Record<string, unknown>,
          state(),
        ),
      )
    }
    if (typeof props.render === 'string') {
      const Tag = dynamic(() => props.render as IntrinsicElementTag)
      return <Tag {...(p as Record<string, unknown>)} />
    }
    return <fieldset {...(p as ElementPropsOf<'fieldset'>)} />
  }

  return (
    <FieldsetRootProvider value={contextValue}>
      <Render
        disabled={disabled()}
        aria-labelledby={props['aria-labelledby'] ?? legendId()}
        data-disabled={disabled() ? '' : undefined}
        {...rest}
        class={typeof props.class === 'function' ? props.class(state()) : props.class}
        style={typeof props.style === 'function' ? props.style(state()) : props.style}
      />
    </FieldsetRootProvider>
  )
}

export namespace FieldsetRoot {
  export type State = FieldsetRootState
  export type Props = FieldsetRootProps
}
