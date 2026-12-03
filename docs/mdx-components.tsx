import type { JSX } from '@solidjs/web'
import type { MDXComponents } from 'solid-file-router/mdx'

import { withBase } from './src/base'
import { CssVarsTable, DataAttributesTable, PropsTable } from './src/components/ApiTable'
import { Callout } from './src/components/Callout'
import { CodeBlock } from './src/components/CodeBlock'
import { Demo } from './src/components/Demo'
import { DocPage } from './src/components/DocPage'

export const DOCS_MDX_COMPONENTS: MDXComponents = {
  DocPage,
  CodeBlock,
  Demo,
  Callout,
  PropsTable,
  DataAttributesTable,
  CssVarsTable,

  h1: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => <h1 {...props} class="docs-h1" />,
  h2: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => <h2 {...props} class="docs-h2" />,
  h3: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props} class="docs-h3" />,
  h4: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => <h4 {...props} class="docs-h4" />,
  p: (props: JSX.HTMLAttributes<HTMLParagraphElement>) => <p {...props} class="docs-p" />,
  ul: (props: JSX.HTMLAttributes<HTMLUListElement>) => <ul {...props} class="docs-ul" />,
  ol: (props: JSX.HTMLAttributes<HTMLOListElement>) => <ol {...props} class="docs-ol" />,
  li: (props: JSX.LiHTMLAttributes<HTMLLIElement>) => <li {...props} class="docs-li" />,
  a: (props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      href={typeof props.href === 'string' ? withBase(props.href) : props.href}
      class="docs-a"
    />
  ),
  blockquote: (props: JSX.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote {...props} class="docs-blockquote" />
  ),
  strong: (props: JSX.HTMLAttributes<HTMLElement>) => <strong {...props} class="docs-strong" />,
  hr: (props: JSX.HTMLAttributes<HTMLHRElement>) => <hr {...props} class="docs-hr" />,
  code: (props: JSX.HTMLAttributes<HTMLElement>) => <code {...props} class="docs-inline-code" />,
  table: (props: JSX.HTMLAttributes<HTMLTableElement>) => (
    <div class="my-5 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table {...props} class="w-full border-collapse text-left text-sm" />
    </div>
  ),
  thead: (props: JSX.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead
      {...props}
      class="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-medium uppercase tracking-wider text-[var(--fg-subtle)]"
    />
  ),
  tbody: (props: JSX.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody {...props} class="divide-y divide-[var(--border)]" />
  ),
  th: (props: JSX.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th {...props} class="px-4 py-2.5 font-medium" />
  ),
  td: (props: JSX.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td {...props} class="px-4 py-2.5 text-[var(--fg-muted)]" />
  ),
}

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...DOCS_MDX_COMPONENTS, ...components }
}
