import type { JSX } from '@solidjs/web'
import { Show, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useFileFieldItemContext } from '../item/FileFieldItemContext'

export interface FileFieldItemPreviewState extends Record<string, unknown> {
  /**
   * Whether the file is an image with a preview URL.
   */
  isImage: boolean
  /**
   * The lazily generated object URL for image files, or `undefined` for non-image files.
   */
  previewUrl: string | undefined
}

export interface FileFieldItemPreviewProps extends BaseUIComponentProps<
  'div',
  FileFieldItemPreviewState
> {
  /**
   * Content rendered when the file is not an image or no preview URL is available.
   */
  fallback?: JSX.Element | undefined
  /**
   * Accessible alt text for the preview `<img>` element.
   * Defaults to the file's `name`.
   */
  alt?: string | undefined
}

/**
 * Renders an `<img>` preview for image files, or optional fallback content for non-image files.
 * Lazily creates an object URL managed by `FileField.Item`.
 * Renders a `<div>` element.
 */
export function FileFieldItemPreview(props: FileFieldItemPreviewProps): JSX.Element {
  const item = useFileFieldItemContext()

  const previewUrl = (): string | undefined => item.getPreviewUrl()
  const isImage = (): boolean => Boolean(previewUrl())

  const state: FileFieldItemPreviewState = {
    get isImage() {
      return isImage()
    },
    get previewUrl() {
      return previewUrl()
    },
  }

  const rest = omit(props, 'fallback', 'alt', 'children')

  return (
    <Render
      defaultTag="div"
      state={state}
      data-image={isImage()}
      data-fallback={!isImage()}
      {...rest}
    >
      <Show when={previewUrl()} fallback={props.fallback ?? props.children}>
        {(url) => <img src={url()} alt={props.alt ?? item.file().name} />}
      </Show>
    </Render>
  )
}

export namespace FileFieldItemPreview {
  export type State = FileFieldItemPreviewState
  export type Props = FileFieldItemPreviewProps
}
