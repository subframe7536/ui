import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useFileFieldItemContext } from '../item/FileFieldItemContext'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'
import { formatFileSize } from '../utils/validate'

export interface FileFieldItemSizeState extends Record<string, unknown> {
  /**
   * The raw file size in bytes.
   */
  size: number
  /**
   * The formatted human-readable file size string.
   */
  formattedSize: string
  /**
   * Whether the file field is disabled.
   */
  disabled: boolean
}

export interface FileFieldItemSizeProps extends BaseUIComponentProps<
  'span',
  FileFieldItemSizeState
> {
  /**
   * Number of decimal places to display when formatting kilobytes and larger units.
   */
  precision?: number | undefined
  /**
   * Custom formatter for converting the byte count into a display string.
   */
  format?: ((bytes: number) => string) | undefined
}

/**
 * Displays the formatted human-readable size of the file represented by the parent `FileField.Item`.
 * Renders a `<span>` element.
 */
export function FileFieldItemSize(props: FileFieldItemSizeProps): JSX.Element {
  const root = useFileFieldRootContext()
  const item = useFileFieldItemContext()

  const size = (): number => item.file().size
  const formattedSize = (): string =>
    props.format ? props.format(size()) : formatFileSize(size(), props.precision)
  const disabled = (): boolean => root.state.disabled

  const state: FileFieldItemSizeState = {
    get size() {
      return size()
    },
    get formattedSize() {
      return formattedSize()
    },
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(props, 'precision', 'format', 'children')

  return (
    <Render defaultTag="span" state={state} data-disabled={disabled()} {...rest}>
      {props.children ?? formattedSize()}
    </Render>
  )
}

export namespace FileFieldItemSize {
  export type State = FileFieldItemSizeState
  export type Props = FileFieldItemSizeProps
}
