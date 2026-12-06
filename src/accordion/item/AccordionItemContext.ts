import type { Accessor } from 'solid-js'

import type { CollapsibleRootContextValue } from '../../collapsible/root/CollapsibleRootContext'
import { createContextProvider } from '../../internals/create-context-provider'

import type { AccordionItemState } from './AccordionItem'

export interface AccordionItemContextValue {
  collapsible: CollapsibleRootContextValue
  defaultTriggerId: Accessor<string>
  state: AccordionItemState
  setTriggerId: (updater: (prev: string | null | undefined) => string | null | undefined) => void
  triggerId: Accessor<string | undefined>
}

/**
 * @internal
 */
export const [AccordionItemContext, useAccordionItemContext, useOptionalAccordionItemContext] =
  createContextProvider<AccordionItemContextValue>('AccordionItem')
