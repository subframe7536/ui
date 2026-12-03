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

export const [CSPContextProvider, , useOptionalCSPContext] =
  createContextProvider<CSPContextValue>('CSP')

/**
 * Returns the Content Security Policy configuration from the nearest `<CSPProvider>`,
 * or default values (`nonce: undefined`, `disableStyleElements: false`) outside a provider.
 */
export function useCSPContext(): CSPContextValue {
  return useOptionalCSPContext() ?? DEFAULT_CSP_CONTEXT_VALUE
}
