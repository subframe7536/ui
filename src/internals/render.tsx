// @refresh skip
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  ComponentRenderProp,
  ElementPropsOf,
  IntrinsicElementTag,
  MaybeAccessor,
  RenderElementProps,
} from './types'
import { EMPTY_STATE } from './utils'

export type RenderProps<
  Tag extends IntrinsicElementTag = IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
> = RenderElementProps<Tag> & {
  defaultTag: Tag
  render?: ComponentRenderProp<any, State> | undefined
  state?: MaybeAccessor<State> | undefined
}

const INTRINSIC_RENDERERS: Partial<
  Record<IntrinsicElementTag, (p: Record<string, unknown>) => JSX.Element>
> = {
  div: (p) => <div {...(p as ElementPropsOf<'div'>)} />,
  span: (p) => <span {...(p as ElementPropsOf<'span'>)} />,
  button: (p) => <button {...(p as ElementPropsOf<'button'>)} />,
  input: (p) => <input {...(p as ElementPropsOf<'input'>)} />,
  a: (p) => <a {...(p as ElementPropsOf<'a'>)} />,
  p: (p) => <p {...(p as ElementPropsOf<'p'>)} />,
  h2: (p) => <h2 {...(p as ElementPropsOf<'h2'>)} />,
  h3: (p) => <h3 {...(p as ElementPropsOf<'h3'>)} />,
  label: (p) => <label {...(p as ElementPropsOf<'label'>)} />,
  img: (p) => <img {...(p as ElementPropsOf<'img'>)} />,
  fieldset: (p) => <fieldset {...(p as ElementPropsOf<'fieldset'>)} />,
  form: (p) => <form {...(p as ElementPropsOf<'form'>)} />,
  li: (p) => <li {...(p as ElementPropsOf<'li'>)} />,
  ul: (p) => <ul {...(p as ElementPropsOf<'ul'>)} />,
  nav: (p) => <nav {...(p as ElementPropsOf<'nav'>)} />,
  output: (p) => <output {...(p as ElementPropsOf<'output'>)} />,
}

function renderFallbackTag(tag: IntrinsicElementTag, p: Record<string, unknown>): JSX.Element {
  const Tag = dynamic(() => tag)
  return <Tag {...p} />
}

/**
 * Shared internal element renderer for Base UI parts.
 * Dispatches synchronously on mount between a custom render function (executed
 * inside `untrack`), a replacement HTML tag name, or the part's default intrinsic tag.
 *
 * `@refresh skip` keeps this low-level dispatcher out of dev HMR memo wrappers so
 * default-tag rendering and context-guard error propagation stay synchronous.
 */
export function Render<
  Tag extends IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
>(props: RenderProps<Tag, State>): JSX.Element {
  const rest = omit(props, 'defaultTag', 'render', 'state') as Record<string, unknown>
  const renderProp = untrack(() => props.render)

  const element: JSX.Element =
    typeof renderProp === 'function'
      ? untrack(() => {
          const resolvedState =
            typeof props.state === 'function'
              ? (props.state as () => State)()
              : ((props.state ?? EMPTY_STATE) as State)
          return renderProp(rest, resolvedState)
        })
      : typeof renderProp === 'string'
        ? renderFallbackTag(renderProp, rest)
        : (
            INTRINSIC_RENDERERS[untrack(() => props.defaultTag)] ??
            ((p) =>
              renderFallbackTag(
                untrack(() => props.defaultTag),
                p,
              ))
          )(rest)

  return element
}
