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

export const [FieldsetRootProvider, useFieldsetRootContext] =
  createContextProvider<FieldsetRootContextValue>('FieldsetRoot', {
    missingMessage:
      '@subf/ui: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>.',
  })

export const FieldsetRootContext = FieldsetRootProvider
