import type { JSX } from '@solidjs/web'
import type { MDXComponents, MdxWrapperProps } from 'solid-file-router/mdx'
import { Show } from 'solid-js'

import { withBase } from './src/base'
import { CssVarsTable, DataAttributesTable, PropsTable } from './src/components/ApiTable'
import { Callout } from './src/components/Callout'
import { CodeBlock } from './src/components/CodeBlock'
import { Demo } from './src/components/Demo'
import { DocPage } from './src/components/DocPage'

export type DocFrontmatter = {
  title?: string
  description?: string
  section?: string
  package?: string
  baseUi?: string
}

function HeadingLink(props: { id?: string; children?: JSX.Element }): JSX.Element {
  return (
    <Show when={props.id} fallback={props.children}>
      {(id) => (
        <a
          href={`#${id()}`}
          class="rounded-md text-inherit no-underline hover:(underline decoration-1 underline-offset-4) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
        >
          {props.children}
        </a>
      )}
    </Show>
  )
}

function isStaticTextAssetHref(href?: string): boolean {
  if (!href || !href.startsWith('/')) {
    return false
  }
  const pathname = href.split('#')[0]?.split('?')[0] ?? ''
  return pathname.endsWith('.txt') || pathname.endsWith('.md')
}

export const DOCS_MDX_COMPONENTS: MDXComponents = {
  wrapper: (props: MdxWrapperProps<DocFrontmatter>) => (
    <DocPage
      routePath={props.routePath ?? ''}
      title={typeof props.frontmatter.title === 'string' ? props.frontmatter.title : ''}
      description={
        typeof props.frontmatter.description === 'string' ? props.frontmatter.description : ''
      }
      section={typeof props.frontmatter.section === 'string' ? props.frontmatter.section : ''}
      packagePath={typeof props.frontmatter.package === 'string' ? props.frontmatter.package : ''}
      baseUiHref={typeof props.frontmatter.baseUi === 'string' ? props.frontmatter.baseUi : ''}
      headings={props.headings}
    >
      {props.children}
    </DocPage>
  ),
  CodeBlock,
  Demo,
  Callout,
  PropsTable,
  DataAttributesTable,
  CssVarsTable,

  h1: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => <h1 {...props} class="docs-h1" />,
  h2: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...props} class="docs-h2">
      <HeadingLink id={typeof props.id === 'string' ? props.id : undefined}>
        {props.children}
      </HeadingLink>
    </h2>
  ),
  h3: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 {...props} class="docs-h3">
      <HeadingLink id={typeof props.id === 'string' ? props.id : undefined}>
        {props.children}
      </HeadingLink>
    </h3>
  ),
  h4: (props: JSX.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 {...props} class="docs-h4">
      <HeadingLink id={typeof props.id === 'string' ? props.id : undefined}>
        {props.children}
      </HeadingLink>
    </h4>
  ),
  p: (props: JSX.HTMLAttributes<HTMLParagraphElement>) => <p {...props} class="docs-p" />,
  ul: (props: JSX.HTMLAttributes<HTMLUListElement>) => <ul {...props} class="docs-ul" />,
  ol: (props: JSX.HTMLAttributes<HTMLOListElement>) => <ol {...props} class="docs-ol" />,
  li: (props: JSX.LiHTMLAttributes<HTMLLIElement>) => <li {...props} class="docs-li" />,
  a: (props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternalAsset = () =>
      typeof props.href === 'string' && isStaticTextAssetHref(props.href)
    const rel = () => {
      if (!isExternalAsset()) {
        return props.rel
      }
      if (typeof props.rel !== 'string' || !props.rel) {
        return 'external'
      }
      return props.rel.includes('external') ? props.rel : `${props.rel} external`
    }
    return (
      <a
        {...props}
        href={typeof props.href === 'string' ? withBase(props.href) : props.href}
        rel={rel()}
        class="docs-a"
      />
    )
  },
  blockquote: (props: JSX.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote {...props} class="docs-blockquote" />
  ),
  strong: (props: JSX.HTMLAttributes<HTMLElement>) => <strong {...props} class="docs-strong" />,
  em: (props: JSX.HTMLAttributes<HTMLElement>) => <em {...props} />,
  kbd: (props: JSX.HTMLAttributes<HTMLElement>) => (
    <kbd
      {...props}
      class="inline-flex items-center rounded-sm border border-[var(--color-border)] bg-[var(--gray-s2)] px-1.5 py-0.5 font-mono text-xs leading-none text-[var(--color-foreground)]"
    />
  ),
  hr: (props: JSX.HTMLAttributes<HTMLHRElement>) => <hr {...props} class="docs-hr" />,
  code: (props: JSX.HTMLAttributes<HTMLElement>) => <code {...props} class="docs-inline-code" />,
  table: (props: JSX.HTMLAttributes<HTMLTableElement>) => (
    <div class="my-5 overflow-x-auto rounded-xl border border-[var(--color-border)]">
      <table
        {...props}
        class="w-full border-separate border-spacing-0 text-left text-sm leading-5 text-[var(--gray-t1)]"
      />
    </div>
  ),
  thead: (props: JSX.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead
      {...props}
      class="bg-[var(--gray-s2)] text-sm font-normal text-[var(--color-foreground)]"
    />
  ),
  tbody: (props: JSX.HTMLAttributes<HTMLTableSectionElement>) => <tbody {...props} />,
  th: (props: JSX.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      class="border-b border-[var(--color-border)] px-3 py-2.5 font-normal text-[var(--color-foreground)]"
    />
  ),
  td: (props: JSX.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      class="border-b border-[var(--color-border)] px-3 py-2.5 [tr:last-child>&]:border-b-0"
    />
  ),
}

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...DOCS_MDX_COMPONENTS, ...components }
}
