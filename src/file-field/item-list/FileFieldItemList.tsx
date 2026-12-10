import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { useFileFieldRootContext } from '../root/FileFieldRootContext'

export interface FileFieldItemListState extends Record<string, unknown> {
  /**
   * Whether no files are currently selected.
   */
  empty: boolean
  /**
   * The number of currently selected files.
   */
  count: number
  /**
   * Whether the file field is disabled.
   */
  disabled: boolean
}

export interface FileFieldItemListProps extends Omit<
  BaseUIComponentProps<'ul', FileFieldItemListState>,
  'children'
> {
  /**
   * The list items, or a render function receiving the current array of selected `File` objects.
   */
  children?: JSX.Element | ((files: Array<File>) => JSX.Element)
}

/**
 * A list container for displaying selected files.
 * Supports either standard children or a function child `(files) => JSX.Element`.
 * Renders a `<ul>` element.
 */
export function FileFieldItemList(props: FileFieldItemListProps): JSX.Element {
  const root = useFileFieldRootContext()

  const empty = (): boolean => root.state.empty
  const count = (): number => root.files().length
  const disabled = (): boolean => root.state.disabled

  const state: FileFieldItemListState = {
    get empty() {
      return empty()
    },
    get count() {
      return count()
    },
    get disabled() {
      return disabled()
    },
  }

  const rest = omit(props, 'children')

  return (
    <Render defaultTag="ul" state={state} data-empty={empty()} data-disabled={disabled()} {...rest}>
      {typeof props.children === 'function' ? props.children(root.files()) : props.children}
    </Render>
  )
}

export namespace FileFieldItemList {
  export type State = FileFieldItemListState
  export type Props = FileFieldItemListProps
}
