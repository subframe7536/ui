import type { Accessor } from 'solid-js'

import { createContextProvider } from '../../internals/create-context-provider'

export interface FileFieldItemContextValue {
  /**
   * Reactive accessor returning the `File` represented by this item.
   */
  file: Accessor<File>
  /**
   * Zero-based index of the file in the list.
   */
  index: Accessor<number>
  /**
   * Whether the file has an `image/*` MIME type.
   */
  isImage: Accessor<boolean>
  /**
   * Lazily creates and returns an object URL for image files, revoked automatically on cleanup.
   */
  getPreviewUrl: () => string | undefined
  /**
   * Removes this file from the owning `FileField.Root`.
   */
  remove: (event: Event, trigger?: Element) => void
}

export const [FileFieldItemContextProvider, useFileFieldItemContext] =
  createContextProvider<FileFieldItemContextValue>('FileFieldItem')
