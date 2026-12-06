// @refresh skip
import { dynamic } from '@solidjs/web'
import type { JSX } from '@solidjs/web'
import { omit, untrack } from 'solid-js'

import type {
  ComponentRenderProp,
  ElementPropsOf,
  HTMLProps,
  IntrinsicElementTag,
  MaybeAccessor,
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

function renderIntrinsicTag(tag: IntrinsicElementTag, p: Record<string, unknown>): JSX.Element {
  const renderer = INTRINSIC_RENDERERS[tag]
  if (renderer) {
    return renderer(p)
  }
  const Tag = dynamic(() => tag)
  return <Tag {...p} />
}

/**
 * Shared internal element renderer for Base UI parts.
 * Dispatches synchronously on mount between a custom render function (executed
 * inside `untrack`), a replacement HTML tag name, or the part's default intrinsic tag.
 *
 * Unlike wrapping every element in `<Dynamic>`, synchronous mount-time dispatch avoids
 * per-part `createMemo` overhead and preserves synchronous context-guard error propagation
 * in SolidJS 2.0. `@refresh skip` keeps dev HMR from re-introducing a memo wrapper.
 */
export function Render<
  Tag extends IntrinsicElementTag,
  State extends Record<string, unknown> = Record<string, never>,
  RenderFnProps extends Record<string, unknown> = HTMLProps,
>(props: RenderProps<Tag, State, RenderFnProps>): JSX.Element {
  const rest = omit(props, 'defaultTag', 'render', 'state') as Record<string, unknown>
  const renderProp = untrack(() => props.render)

  const element: JSX.Element =
    typeof renderProp === 'function'
      ? untrack(() => {
          const resolvedState =
            typeof props.state === 'function'
              ? (props.state as () => State)()
              : ((props.state ?? EMPTY_STATE) as State)
          return renderProp(rest as RenderFnProps, resolvedState)
        })
      : typeof renderProp === 'string'
        ? renderIntrinsicTag(renderProp, rest)
        : renderIntrinsicTag(
            untrack(() => props.defaultTag),
            rest,
          )

  return element
}
