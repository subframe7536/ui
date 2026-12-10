import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit, onCleanup, untrack } from 'solid-js'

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

  let objectUrl: string | undefined
  let objectUrlFile: File | undefined
  const [previewVersion, setPreviewVersion] = createSignal(0)

  const revokeCurrentUrl = (): void => {
    if (objectUrl !== undefined) {
      if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(objectUrl)
      }
      objectUrl = undefined
      objectUrlFile = undefined
    }
  }

  createEffect(
    () => props.file,
    (currentFile) => {
      if (objectUrlFile && objectUrlFile !== currentFile) {
        revokeCurrentUrl()
        setPreviewVersion((v) => v + 1)
      }
    },
  )

  onCleanup(() => {
    revokeCurrentUrl()
  })

  const getPreviewUrl = (): string | undefined => {
    previewVersion()
    const currentFile = props.file
    if (!currentFile.type.startsWith('image/')) {
      return undefined
    }
    if (objectUrl !== undefined && objectUrlFile === currentFile) {
      return objectUrl
    }
    revokeCurrentUrl()
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      objectUrl = URL.createObjectURL(currentFile)
      objectUrlFile = currentFile
      return objectUrl
    }
    return undefined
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
