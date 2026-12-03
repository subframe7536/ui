import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

import type { ImageLoadingStatus } from './AvatarRoot'

export interface AvatarRootContextValue {
  imageLoadingStatus: Accessor<ImageLoadingStatus>
  setImageLoadingStatus: (status: ImageLoadingStatus) => void
}

export const [AvatarRootProvider, useAvatarRootContext, useOptionalAvatarRootContext] =
  createContextProvider<AvatarRootContextValue>('AvatarRoot')
