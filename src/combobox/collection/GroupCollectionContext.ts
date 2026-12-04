import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface GroupCollectionContextValue {
  items: Accessor<ReadonlyArray<any>>
}

export const [
  GroupCollectionContextProvider,
  useGroupCollectionContextRequired,
  useOptionalGroupCollectionContext,
] = createContextProvider<GroupCollectionContextValue>('GroupCollection')

export function useGroupCollectionContext(): GroupCollectionContextValue | undefined {
  return useOptionalGroupCollectionContext()
}
