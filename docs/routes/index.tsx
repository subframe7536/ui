import type { JSX } from '@solidjs/web'
import { defineRoute } from 'solid-file-router'

import { BasicDialogDemo } from '../pages/components/dialog/demos/basic'
import { BasicSelectDemo } from '../pages/components/select/demos/basic'
import { withBase } from '../src/base'

export const route = defineRoute({
  metadata: {
    title: '@subf/ui — Unstyled UI Components for SolidJS 2.0',
    description:
      'Unstyled, accessible SolidJS 2.0 UI primitives aligned with Base UI semantics, props, keyboard interactions, and data attributes.',
  },
})

export default function LandingPage(): JSX.Element {
  return (
    <div class="mx-auto max-w-[1120px] px-6 pb-24 pt-12 sm:px-10 sm:pt-20">
      <section class="max-w-3xl">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--gray-s2)] px-3 py-1 text-[0.75rem] text-[var(--gray-t1)]">
          <span class="size-1.5 rounded-full bg-[var(--green-t1)]" />
          <span>Built natively for SolidJS 2.0 · Aligned with Base UI</span>
        </div>

        <h1 class="text-4xl font-bold tracking-[-0.03em] text-[var(--color-foreground)] sm:text-[3.25rem] sm:leading-[1.08] [text-wrap:balance]">
          Unstyled UI components for building accessible web apps
        </h1>

        <p class="mt-6 max-w-2xl text-[1.125rem] leading-7 text-[var(--gray-t1)]">
          <strong class="font-bold text-[var(--color-foreground)]">@subf/ui</strong> brings Base
          UI&apos;s predictable compound API, keyboard navigation, and{' '}
          <code class="docs-inline-code">data-*</code> styling hooks to SolidJS 2.0 — powered
          directly by fine-grained reactivity with zero React adapter overhead.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={withBase('/overview/quick-start')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[var(--color-foreground)] px-4 text-[0.875rem] font-medium text-[var(--color-content)] transition-opacity hover:opacity-90 focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Documentation</span>
            <span class="i-lucide:arrow-right size-4" />
          </a>
          <a
            href={withBase('/components/dialog')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-4 text-[0.875rem] font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Browse components</span>
          </a>
        </div>
      </section>

      <section class="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)]">
          <div class="flex h-9 items-center justify-between border-b border-[var(--color-border)] bg-[var(--gray-s2)] px-3 text-[0.8125rem]">
            <span class="font-mono text-[var(--gray-t2)]">Dialog</span>
            <a
              href={withBase('/components/dialog')}
              class="docs-ghost-btn h-6 text-[0.75rem] text-[var(--gray-t1)]"
            >
              <span>Docs</span>
              <span class="i-lucide:arrow-up-right size-3.5" />
            </a>
          </div>
          <div class="flex min-h-52 items-center justify-center bg-[var(--color-content)] p-8">
            <BasicDialogDemo />
          </div>
        </div>

        <div class="overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)]">
          <div class="flex h-9 items-center justify-between border-b border-[var(--color-border)] bg-[var(--gray-s2)] px-3 text-[0.8125rem]">
            <span class="font-mono text-[var(--gray-t2)]">Select</span>
            <a
              href={withBase('/components/select')}
              class="docs-ghost-btn h-6 text-[0.75rem] text-[var(--gray-t1)]"
            >
              <span>Docs</span>
              <span class="i-lucide:arrow-up-right size-3.5" />
            </a>
          </div>
          <div class="flex min-h-52 items-center justify-center bg-[var(--color-content)] p-8">
            <BasicSelectDemo />
          </div>
        </div>
      </section>

      <section class="mt-20 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-12 md:grid-cols-3">
        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">
            Accessible by default
          </h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            Full WAI-ARIA roles, focus containment, nested overlay stack coordination, scroll
            locking, and typeahead navigation baked into every primitive.
          </p>
        </div>

        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">
            Unstyled &amp; UnoCSS ready
          </h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            Zero shipped CSS. Style every state with{' '}
            <code class="docs-inline-code">data-[open]</code>,{' '}
            <code class="docs-inline-code">data-[starting-style]</code>, CSS variables, or
            functional <code class="docs-inline-code">class</code> props.
          </p>
        </div>

        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">Native SolidJS 2.0</h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            Direct Solid 2 JSX, <code class="docs-inline-code">omit()</code> prop forwarding, native
            ref array flattening, and lazy state getters with zero wrapper proxies.
          </p>
        </div>
      </section>
    </div>
  )
}
