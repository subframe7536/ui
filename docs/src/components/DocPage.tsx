import type { JSX } from '@solidjs/web'
import type { MdxHeading } from 'solid-file-router/mdx'
import { For, Show, createEffect, createSignal } from 'solid-js'

import { withBase } from '../base'
import { getPrevNextNav } from '../nav'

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

export function DocPage(props: DocPageProps): JSX.Element {
  const [activeSlug, setActiveSlug] = createSignal('')
  const pager = () => getPrevNextNav(props.routePath)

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
    <div class="flex w-full items-start px-6 pt-6 pb-16 sm:px-10 md:px-12 lg:px-0 lg:pt-0">
      <article class="mx-auto min-w-0 w-full max-w-[48rem] flex-1 lg:mx-0">
        <header class="mb-6">
          <h1 class="docs-h1">{props.title}</h1>
          <Show when={props.description || props.packagePath || props.baseUiHref}>
            <div class="-mt-3 flex flex-col items-start gap-4 text-[1.125rem] leading-7 text-[var(--gray-t1)] [text-wrap:pretty]">
              <Show when={props.description}>
                <p class="m-0">{props.description}</p>
              </Show>
              <Show when={props.packagePath || props.baseUiHref}>
                <div class="flex max-w-full flex-wrap items-center gap-x-6 gap-y-0">
                  <Show when={props.packagePath}>
                    <span class="-mx-2 inline-flex items-baseline gap-1.5 px-2 py-1 text-[0.875rem] leading-5 text-[var(--color-foreground)]">
                      <span class="i-lucide:package size-3.5 translate-y-[2px] text-[var(--gray-t1)]" />
                      <code class="font-mono text-[0.8125rem] text-[var(--color-foreground)]">
                        {props.packagePath}
                      </code>
                    </span>
                  </Show>
                  <Show when={props.baseUiHref}>
                    <a
                      href={props.baseUiHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="-mx-2 inline-flex shrink-0 items-baseline gap-1.5 rounded-[4px] px-2 py-1 text-[0.875rem] leading-5 text-[var(--color-foreground)] hover:(underline decoration-1 underline-offset-[3px]) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2)"
                    >
                      <span>Base UI reference</span>
                      <span class="i-lucide:arrow-up-right size-3.5 translate-y-[2px] text-[var(--gray-t1)]" />
                    </a>
                  </Show>
                </div>
              </Show>
            </div>
          </Show>
        </header>

        <div class="min-w-0">{props.children}</div>

        <Show when={pager().prev || pager().next}>
          <nav
            aria-label="Pagination"
            class="mt-14 grid grid-cols-1 gap-3 border-t border-[var(--color-border)] pt-6 sm:grid-cols-2"
          >
            <div>
              <Show when={pager().prev}>
                {(prev) => (
                  <a
                    href={withBase(prev().href)}
                    class="group flex flex-col rounded-[12px] border border-[var(--color-border)] p-4 transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
                  >
                    <span class="flex items-center gap-1 text-[0.8125rem] text-[var(--gray-t1)]">
                      <span class="i-lucide:arrow-left size-3.5 transition-transform group-hover:-translate-x-0.5" />
                      <span>Previous</span>
                    </span>
                    <span class="mt-1 text-[0.875rem] font-medium text-[var(--color-foreground)]">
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
                    class="group flex flex-col items-end rounded-[12px] border border-[var(--color-border)] p-4 text-right transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
                  >
                    <span class="flex items-center gap-1 text-[0.8125rem] text-[var(--gray-t1)]">
                      <span>Next</span>
                      <span class="i-lucide:arrow-right size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span class="mt-1 text-[0.875rem] font-medium text-[var(--color-foreground)]">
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
        <div class="hidden w-[var(--sidebar-width)] shrink-0 pl-8 xl:block">
          <nav
            aria-label="On this page"
            class="docs-scroll fixed top-[var(--header-height)] max-h-[calc(100dvh-var(--header-height))] w-[calc(var(--sidebar-width)-2rem)] overflow-y-auto pt-1 pb-6 text-[0.875rem] leading-[1.375rem]"
          >
            <ul class="flex flex-col items-start text-[var(--gray-t1)]">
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
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                    window.history.replaceState(
                      null,
                      '',
                      window.location.pathname + window.location.search,
                    )
                  }}
                  class="inline-flex rounded-[6px] px-2 py-[0.1875rem] text-[var(--gray-t1)] hover:(underline decoration-[var(--gray-p1)] decoration-1 underline-offset-2) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2)"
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
                            ? 'inline-flex rounded-[6px] px-2 py-[0.1875rem] font-medium text-[var(--color-foreground)] hover:(underline decoration-1 underline-offset-2 decoration-[var(--gray-p1)]) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2)'
                            : 'inline-flex rounded-[6px] px-2 py-[0.1875rem] text-[var(--gray-t1)] hover:(underline decoration-1 underline-offset-2 decoration-[var(--gray-p1)]) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2)'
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
