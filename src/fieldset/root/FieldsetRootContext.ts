import type { Accessor, Setter } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface FieldsetRootContextValue {
  /**
   * The `id` of the associated `<Fieldset.Legend>` element.
   */
  legendId: Accessor<string | undefined>
  /**
   * Updates the `id` of the associated `<Fieldset.Legend>` element.
   */
  setLegendId: Setter<string | undefined>
  /**
   * Whether the fieldset is disabled (including inherited ancestor `<Fieldset.Root disabled>` state).
   */
  disabled: Accessor<boolean>
}

export const [FieldsetRootProvider, , useOptionalFieldsetRootContext] =
  createContextProvider<FieldsetRootContextValue>('FieldsetRoot')

export const FieldsetRootContext = FieldsetRootProvider

export function useFieldsetRootContext(optional: true): FieldsetRootContextValue | undefined
export function useFieldsetRootContext(optional?: false): FieldsetRootContextValue
export function useFieldsetRootContext(optional = false): FieldsetRootContextValue | undefined {
  const context = useOptionalFieldsetRootContext()
  if (!context && !optional) {
    throw new Error(
      '@subf/ui: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.',
    )
  }
  return context
}
