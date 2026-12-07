import type { Accessor } from 'solid-js'

import { createContextProvider } from './create-context-provider'

export interface CSPContextValue {
  nonce: Accessor<string | undefined>
  disableStyleElements: Accessor<boolean>
}

const DEFAULT_CSP_CONTEXT_VALUE: CSPContextValue = {
  nonce: () => undefined,
  disableStyleElements: () => false,
}

export const [CSPContextProvider, useCSPContext] = createContextProvider<CSPContextValue>('CSP', {
  defaultValue: DEFAULT_CSP_CONTEXT_VALUE,
})
