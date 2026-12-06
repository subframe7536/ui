import type { JSX } from '@solidjs/web'
import { createEffect, createSignal, omit } from 'solid-js'

import { Render } from '../../internals/render'
import type { BaseUIComponentProps } from '../../internals/types'
import { EMPTY_STATE } from '../../internals/utils'
import { useSelectContext } from '../root/SelectRootContext'

export interface SelectListState extends Record<string, unknown> {}

export interface SelectListProps extends BaseUIComponentProps<'div', SelectListState> {}

const LIST_FUNCTIONAL_STYLES: JSX.CSSProperties = {
  position: 'relative',
  'max-height': '100%',
  'overflow-x': 'hidden',
  'overflow-y': 'auto',
}

/**
 * A container for the list of select items.
 * Renders a `<div>` element with `role="listbox"`.
 */
export function SelectList(props: SelectListProps): JSX.Element {
  const ctx = useSelectContext()
  const [el, setEl] = createSignal<HTMLElement>()

  createEffect(
    () => true,
    () => {
      ctx.setHasExplicitList(true)
      return () => {
        ctx.setHasExplicitList(false)
      }
    },
  )

  createEffect(el, (node) => {
    ctx.setListElement(node)
    return () => {
      ctx.setListElement(undefined)
    }
  })

  createEffect(
    () => props.id,
    (id) => {
      if (typeof id === 'string' && id) {
        ctx.setListId(id)
      }
    },
  )

  const resolvedStyle = (): JSX.CSSProperties | string | undefined => {
    const userStyle = typeof props.style === 'function' ? props.style(EMPTY_STATE) : props.style
    if (!ctx.alignItemWithTriggerActive()) {
      return userStyle
    }
    if (typeof userStyle === 'string') {
      return `position:relative;max-height:100%;overflow-x:hidden;overflow-y:auto;${userStyle}`
    }
    return {
      ...LIST_FUNCTIONAL_STYLES,
      ...userStyle,
    }
  }

  const rest = omit(props, 'render', 'class', 'style', 'ref')

  return (
    <Render
      defaultTag="div"
      render={props.render}
      id={props.id ?? ctx.listId()}
      role="listbox"
      aria-multiselectable={ctx.multiple() ? 'true' : undefined}
      aria-readonly={ctx.readOnly() ? 'true' : undefined}
      aria-labelledby={props['aria-labelledby'] ?? ctx.labelId()}
      {...rest}
      ref={[props.ref, (node) => setEl(node)]}
      class={typeof props.class === 'function' ? props.class(EMPTY_STATE) : props.class}
      style={resolvedStyle()}
    />
  )
}

export namespace SelectList {
  export type Props = SelectListProps
  export type State = SelectListState
}
