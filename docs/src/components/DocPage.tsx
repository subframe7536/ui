import type { JSX } from '@solidjs/web'
import type { MdxHeading } from 'solid-file-router/mdx'
import { For, Show, createEffect, createSignal } from 'solid-js'

import { withBase } from '../base'
import { getPrevNextNav } from '../nav'

import { GridNode } from './DocsLayout'

export interface DocPageProps {
  routePath: string
  title: string
  description?: string
  section?: string
  packagePath?: string
  baseUiHref?: string
  headings?: ReadonlyArray<MdxHeading>
  children?: JSX.Element
}

function MarkdownIcon(props: JSX.SVGAttributes<SVGSVGElement>): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M14.846 12.9233H1.154a1.153 1.153 0 0 1-.44136-.0878 1.152 1.152 0 0 1-.37416-.25 1.153 1.153 0 0 1-.25002-.3741 1.154 1.154 0 0 1-.08779-.4414V4.22999A1.15335 1.15335 0 0 1 1.154 3.07666h13.692c.1515 0 .3014.02983.4414.08779a1.1535 1.1535 0 0 1 .7119 1.06554v7.53871c.0001.1515-.0296.3015-.0876.4415-.0579.14-.1428.2673-.2499.3744a1.153 1.153 0 0 1-.3743.2502c-.14.058-.29.0885-.4415.0885m-11-2.308V7.61533l1.53867 1.92333 1.538-1.92333v2.99997h1.53867V5.38533H6.92267l-1.538 1.92333L3.846 5.38533H2.30734v5.23137zm10.308-2.61531h-1.5387V5.38466h-1.538v2.61533H9.53867L11.846 10.6927z"
        fill="currentColor"
      />
    </svg>
  )
}

export function DocPage(props: DocPageProps): JSX.Element {
  const [activeSlug, setActiveSlug] = createSignal('')
  const pager = () => getPrevNextNav(props.routePath)
  const markdownHref = () => {
    const normalized = props.routePath.replace(/\/+$/, '')
    return normalized && normalized !== '/' ? withBase(`${normalized}.md`) : ''
  }
  const sourceHref = () => {
    const pkg = props.packagePath?.trim()
    if (!pkg) {
      return ''
    }
    const subpath = pkg.replace(/^@subf\/ui\/?/, '')
    return subpath
      ? `https://github.com/subframe7536/ui/tree/main/src/${subpath}`
      : 'https://github.com/subframe7536/ui/tree/main/src'
  }

  createEffect(
    () => props.headings ?? [],
    (headings) => {
      if (typeof window === 'undefined' || headings.length === 0) {
        return
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSlug(entry.target.id)
            }
          }
        },
        { rootMargin: '-72px 0px -70% 0px', threshold: 0 },
      )

      for (const h of headings) {
        const el = document.getElementById(h.slug)
        if (el) {
          observer.observe(el)
        }
      }

      return () => observer.disconnect()
    },
  )

  return (
    <div class="flex min-h-[calc(100dvh-var(--header-height))] w-full items-stretch">
      <article class="flex min-w-0 flex-1 flex-col">
        <header class="relative border-b border-(--color-border) px-6 py-8 sm:px-10 md:px-12">
          <GridNode class="-bottom-1 -left-1" />
          <GridNode class="-bottom-1 -right-1" />

          <div class="mx-auto w-full max-w-3xl lg:mx-0">
            <h1 class="docs-h1">{props.title}</h1>
            <Show when={props.description || markdownHref() || sourceHref() || props.baseUiHref}>
              <div class="-mt-2 flex flex-col items-start gap-4 text-lg leading-7 text-(--gray-t1) [text-wrap:pretty]">
                <Show when={props.description}>
                  <p class="m-0">{props.description}</p>
                </Show>
                <Show when={markdownHref() || sourceHref() || props.baseUiHref}>
                  <div class="flex max-w-full flex-wrap items-center gap-x-6 gap-y-0">
                    <Show when={markdownHref()}>
                      {(href) => (
                        <a
                          href={href()}
                          rel="alternate external"
                          type="text/markdown"
                          aria-label="View markdown source"
                          class="-mx-2 inline-flex shrink-0 items-baseline gap-1.5 px-2 py-1 text-sm leading-5 text-(--color-foreground) hover:(underline decoration-1 underline-offset-4) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                        >
                          <MarkdownIcon class="size-4 translate-y-[3px] text-(--gray-t1)" />
                          <span>View as Markdown</span>
                        </a>
                      )}
                    </Show>
                    <Show when={sourceHref()}>
                      {(href) => (
                        <a
                          href={href()}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="-mx-2 inline-flex shrink-0 items-baseline gap-1.5 px-2 py-1 text-sm leading-5 text-(--color-foreground) hover:(underline decoration-1 underline-offset-4) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                        >
                          <span class="i-lucide:github size-3.5 translate-y-0.5 text-(--gray-t1)" />
                          <span>View source</span>
                        </a>
                      )}
                    </Show>
                    <Show when={props.baseUiHref}>
                      <a
                        href={props.baseUiHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="-mx-2 inline-flex shrink-0 items-baseline gap-1.5 px-2 py-1 text-sm leading-5 text-(--color-foreground) hover:(underline decoration-1 underline-offset-4) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                      >
                        <span>Base UI reference</span>
                        <span class="i-lucide:arrow-up-right size-3.5 translate-y-0.5 text-(--gray-t1)" />
                      </a>
                    </Show>
                  </div>
                </Show>
              </div>
            </Show>
          </div>
        </header>

        <div class="flex-1 px-6 py-8 sm:px-10 md:px-12">
          <div class="mx-auto min-w-0 w-full max-w-3xl lg:mx-0">{props.children}</div>
        </div>

        <Show when={pager().prev || pager().next}>
          <nav
            aria-label="Pagination"
            class="relative grid grid-cols-1 border-t border-(--color-border) sm:grid-cols-2"
          >
            <GridNode class="-top-1 -left-1" />
            <GridNode class="-top-1 -right-1" />
            <div class="border-b border-(--color-border) sm:border-r sm:border-b-0">
              <Show when={pager().prev}>
                {(prev) => (
                  <a
                    href={withBase(prev().href)}
                    class="group flex h-full flex-col px-6 py-5 transition-colors hover:bg-(--gray-s2) sm:px-10 md:px-12 focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                  >
                    <span class="flex items-center gap-1 text-sm text-(--gray-t1)">
                      <span class="i-lucide:arrow-left size-3.5 transition-transform group-hover:-translate-x-0.5" />
                      <span>Previous</span>
                    </span>
                    <span class="mt-1 text-sm font-medium text-(--color-foreground)">
                      {prev().title}
                    </span>
                  </a>
                )}
              </Show>
            </div>
            <div>
              <Show when={pager().next}>
                {(next) => (
                  <a
                    href={withBase(next().href)}
                    class="group flex h-full flex-col items-end px-6 py-5 text-right transition-colors hover:bg-(--gray-s2) sm:px-10 md:px-12 focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                  >
                    <span class="flex items-center gap-1 text-sm text-(--gray-t1)">
                      <span>Next</span>
                      <span class="i-lucide:arrow-right size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span class="mt-1 text-sm font-medium text-(--color-foreground)">
                      {next().title}
                    </span>
                  </a>
                )}
              </Show>
            </div>
          </nav>
        </Show>
      </article>

      <Show when={(props.headings?.length ?? 0) > 0}>
        <div class="hidden w-(--sidebar-width) shrink-0 border-l border-(--color-border) xl:block">
          <nav
            aria-label="On this page"
            class="docs-scroll sticky top-(--header-height) max-h-[calc(100dvh-var(--header-height))] overflow-y-auto px-6 py-6 text-sm leading-snug"
          >
            <div class="mb-2 font-mono text-xs uppercase tracking-wider text-(--gray-t1)">
              On this page
            </div>
            <ul class="flex flex-col items-start text-(--gray-t1)">
              <li>
                <a
                  href="#"
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey ||
                      event.button !== 0
                    ) {
                      return
                    }
                    event.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'instant' })
                    window.history.replaceState(
                      null,
                      '',
                      window.location.pathname + window.location.search,
                    )
                  }}
                  class="inline-flex px-2 py-1 text-(--gray-t1) hover:(underline decoration-1 underline-offset-2) hover:decoration-(--gray-p1) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)"
                >
                  (Top)
                </a>
              </li>
              <For each={props.headings}>
                {(heading) => {
                  const isActive = () => activeSlug() === heading.slug
                  return (
                    <li class={heading.depth === 3 ? 'pl-3' : ''}>
                      <a
                        href={`#${heading.slug}`}
                        class={
                          isActive()
                            ? 'inline-flex px-2 py-1 font-medium text-(--color-foreground) hover:(underline decoration-1 underline-offset-2) hover:decoration-(--gray-p1) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)'
                            : 'inline-flex px-2 py-1 text-(--gray-t1) hover:(underline decoration-1 underline-offset-2) hover:decoration-(--gray-p1) focus-visible:(outline-2 -outline-offset-2) focus-visible:outline-(--gray-t2)'
                        }
                      >
                        {heading.text}
                      </a>
                    </li>
                  )
                }}
              </For>
            </ul>
          </nav>
        </div>
      </Show>
    </div>
  )
}
