import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import type {
  ComponentRenderProp,
  HTMLProps,
  IntrinsicElementTag,
  RenderElementProps,
} from './types'
import { EMPTY_STATE } from './utils'

export type RenderProps<
  Tag extends IntrinsicElementTag = IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
  RenderFnProps extends Record<string, unknown> = HTMLProps,
> = RenderElementProps<Tag> & {
  defaultTag: Tag
  render?: ComponentRenderProp<RenderFnProps, State> | undefined
  state?: State | undefined
}

/**
 * Shared internal element renderer for Base UI parts.
 * Delegates to SolidJS 2.0's `dynamic()` to reactively dispatch between a custom
 * `render(props, state)` function, a replacement HTML tag name, or `defaultTag`.
 *
 * Callers should pass a getter-backed `state` object so `render` callbacks stay
 * mounted once while field reads (`state.open`, `state.disabled`, etc.) remain
 * fine-grained reactive.
 */
export function Render<
  Tag extends IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
  RenderFnProps extends Record<string, unknown> = HTMLProps,
>(props: RenderProps<Tag, State, RenderFnProps>): JSX.Element {
  const rest = omit(props, 'defaultTag', 'render', 'state') as Record<string, unknown>

  const Component = dynamic(() => {
    const renderProp = props.render
    if (typeof renderProp === 'function') {
      return (p: Record<string, unknown>) =>
        renderProp(p as RenderFnProps, (props.state ?? EMPTY_STATE) as State)
    }
    return renderProp ?? props.defaultTag
  })

  return <Component {...rest} />
}
