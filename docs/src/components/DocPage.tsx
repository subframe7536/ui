import type { JSX } from '@solidjs/web'
import { For, Show, createEffect, createSignal } from 'solid-js'

import type { DocHeading } from '../../build/mdx'
import { withBase } from '../base'
import { getPrevNextNav } from '../nav'

export interface DocPageProps {
  routePath: string
  title: string
  description?: string
  section?: string
  packagePath?: string
  baseUiHref?: string
  headings?: ReadonlyArray<DocHeading>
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
    <div class="mx-auto flex w-full max-w-[1060px] gap-12 px-5 py-10 sm:px-8 lg:py-12">
      <article class="min-w-0 max-w-[720px] flex-1">
        <header class="mb-8 border-b border-[var(--border)] pb-6">
          <Show when={props.section}>
            <div class="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--fg-subtle)]">
              {props.section}
            </div>
          </Show>
          <h1 class="docs-h1">{props.title}</h1>
          <Show when={props.description}>
            <p class="mt-3 text-base leading-7 text-[var(--fg-muted)]">{props.description}</p>
          </Show>
          <Show when={props.packagePath || props.baseUiHref}>
            <div class="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <Show when={props.packagePath}>
                <code class="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[var(--fg)]">
                  {props.packagePath}
                </code>
              </Show>
              <Show when={props.baseUiHref}>
                <a
                  href={props.baseUiHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-[var(--fg-muted)] transition-colors hover:(border-[var(--border-strong)] text-[var(--fg)])"
                >
                  <span>Base UI reference</span>
                  <span class="i-lucide:arrow-up-right size-3.5" />
                </a>
              </Show>
            </div>
          </Show>
        </header>

        <div class="min-w-0">{props.children}</div>

        <Show when={pager().prev || pager().next}>
          <nav
            aria-label="Pagination"
            class="mt-14 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2"
          >
            <div>
              <Show when={pager().prev}>
                {(prev) => (
                  <a
                    href={withBase(prev().href)}
                    class="group flex flex-col rounded-xl border border-[var(--border)] p-4 transition-colors hover:(border-[var(--border-strong)] bg-[var(--bg-subtle)])"
                  >
                    <span class="flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
                      <span class="i-lucide:arrow-left size-3.5 transition-transform group-hover:-translate-x-0.5" />
                      <span>Previous</span>
                    </span>
                    <span class="mt-1 text-sm font-medium text-[var(--fg)]">{prev().title}</span>
                  </a>
                )}
              </Show>
            </div>
            <div>
              <Show when={pager().next}>
                {(next) => (
                  <a
                    href={withBase(next().href)}
                    class="group flex flex-col items-end rounded-xl border border-[var(--border)] p-4 text-right transition-colors hover:(border-[var(--border-strong)] bg-[var(--bg-subtle)])"
                  >
                    <span class="flex items-center gap-1 text-xs text-[var(--fg-subtle)]">
                      <span>Next</span>
                      <span class="i-lucide:arrow-right size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span class="mt-1 text-sm font-medium text-[var(--fg)]">{next().title}</span>
                  </a>
                )}
              </Show>
            </div>
          </nav>
        </Show>
      </article>

      <Show when={(props.headings?.length ?? 0) > 0}>
        <aside class="hidden w-52 shrink-0 xl:block">
          <div class="sticky top-22">
            <div class="mb-3 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--fg-subtle)]">
              On this page
            </div>
            <ul class="space-y-1.5 border-l border-[var(--border)] text-[0.8125rem]">
              <For each={props.headings}>
                {(heading) => {
                  const isActive = () => activeSlug() === heading.slug
                  return (
                    <li>
                      <a
                        href={`#${heading.slug}`}
                        class={
                          isActive()
                            ? `block -ml-px border-l border-[var(--fg)] py-0.5 font-medium text-[var(--fg)] transition-colors ${heading.depth === 3 ? 'pl-6' : 'pl-3.5'}`
                            : `block -ml-px border-l border-transparent py-0.5 text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] ${heading.depth === 3 ? 'pl-6' : 'pl-3.5'}`
                        }
                      >
                        {heading.text}
                      </a>
                    </li>
                  )
                }}
              </For>
            </ul>
          </div>
        </aside>
      </Show>
    </div>
  )
}
