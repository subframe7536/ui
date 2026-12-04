import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { AccordionItemState } from './AccordionItem'

export interface AccordionItemContextValue {
  defaultTriggerId: Accessor<string>
  open: Accessor<boolean>
  state: Accessor<AccordionItemState>
  setTriggerId: (updater: (prev: string | null | undefined) => string | null | undefined) => void
  triggerId: Accessor<string | undefined>
}

/**
 * @internal
 */
export const [AccordionItemContext, useAccordionItemContext, useOptionalAccordionItemContext] =
  createContextProvider<AccordionItemContextValue>('AccordionItem')
