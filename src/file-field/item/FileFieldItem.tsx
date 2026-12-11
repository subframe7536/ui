import { isServer } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import {
  createMemo,
  createRoot,
  createSignal,
  getOwner,
  isHydrating,
  omit,
  onCleanup,
  onSettled,
  runWithOwner,
  untrack,
} from 'solid-js'
import type { Accessor, Owner } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'

import { FileFieldItemContextProvider } from './FileFieldItemContext'
import type { FileFieldItemContextValue } from './FileFieldItemContext'

export interface FileFieldItemState extends Record<string, unknown> {
  /**
   * The `File` instance represented by this item.
   */
  file: File
  /**
   * Zero-based index of the file within the selected file list.
   */
  index: number
  /**
   * Whether the file has an `image/*` MIME type.
   */
  isImage: boolean
  /**
   * Whether the file field is disabled.
   */
  disabled: boolean
}

export interface FileFieldItemProps extends BaseUIComponentProps<'div', FileFieldItemState> {
  /**
   * The `File` instance represented by this item.
   */
  file: File
  /**
   * Optional zero-based index of the file in the list.
   * Derived automatically from the root's file list when omitted.
   */
  index?: number | undefined
}

/**
 * Provides per-file context and lazy preview URL lifecycle management for a single selected file.
 * Renders a `<div>` element with `role="listitem"`.
 */
export function FileFieldItem(props: FileFieldItemProps): JSX.Element {
  const root = useFileFieldRootContext()

  const file = (): File => props.file
  const index = (): number => props.index ?? root.files().indexOf(props.file)
  const isImage = (): boolean => props.file.type.startsWith('image/')
  const disabled = (): boolean => root.state.disabled

  let previewScope: Owner | null = null
  let disposePreviewScope: (() => void) | undefined
  createRoot((dispose) => {
    previewScope = getOwner()
    disposePreviewScope = dispose
  })
  let previewMemo: Accessor<string | undefined> | undefined
  onCleanup(() => {
    disposePreviewScope?.()
  })

  // The server never has an object URL, so while the browser claims server HTML the preview
  // must render the same fallback and only switch to the image once hydration has settled.
  const [hydrated, setHydrated] = createSignal(!isHydrating())
  onSettled(() => {
    setHydrated(true)
  })

  const getPreviewUrl = (): string | undefined => {
    if (isServer || !hydrated()) {
      return undefined
    }
    if (!previewMemo) {
      const createPreviewMemo = () =>
        createMemo<string | undefined>(() => {
          const currentFile = props.file
          if (!currentFile.type.startsWith('image/')) {
            return undefined
          }
          if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            const url = URL.createObjectURL(currentFile)
            onCleanup(() => {
              if (typeof URL.revokeObjectURL === 'function') {
                URL.revokeObjectURL(url)
              }
            })
            return url
          }
          return undefined
        })
      previewMemo = previewScope
        ? runWithOwner(previewScope, createPreviewMemo)
        : createPreviewMemo()
    }
    return previewMemo?.()
  }

  const remove = (event: Event, trigger?: Element): void => {
    root.removeFile(untrack(file), 'item-delete', event, trigger)
  }

  const state: FileFieldItemState = {
    get file() {
      return file()
    },
    get index() {
      return index()
    },
    get isImage() {
      return isImage()
    },
    get disabled() {
      return disabled()
    },
  }

  const contextValue: FileFieldItemContextValue = {
    file,
    index,
    isImage,
    getPreviewUrl,
    remove,
  }

  const rest = omit(props, 'file', 'index')

  return (
    <FileFieldItemContextProvider value={contextValue}>
      <Render defaultTag="div" role="listitem" state={state} data-disabled={disabled()} {...rest} />
    </FileFieldItemContextProvider>
  )
}

export namespace FileFieldItem {
  export type State = FileFieldItemState
  export type Props = FileFieldItemProps
}
