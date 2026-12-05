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
    <div class="mx-auto max-w-[1120px] px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
      <section class="max-w-3xl">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--fg-muted)]">
          <span class="size-1.5 rounded-full bg-emerald-500" />
          <span>Built natively for SolidJS 2.0 · Aligned with Base UI</span>
        </div>

        <h1 class="text-4xl font-semibold tracking-[-0.035em] text-[var(--fg)] sm:text-6xl sm:leading-[1.06]">
          Unstyled UI components for building accessible web apps
        </h1>

        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--fg-muted)]">
          <strong class="font-medium text-[var(--fg)]">@subf/ui</strong> brings Base UI&apos;s
          predictable compound API, keyboard navigation, and{' '}
          <code class="docs-inline-code">data-*</code> styling hooks to SolidJS 2.0 — powered
          directly by fine-grained reactivity with zero React adapter overhead.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={withBase('/overview/quick-start')}
            class="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
          >
            <span>Get started</span>
            <span class="i-lucide:arrow-right size-4" />
          </a>
          <a
            href={withBase('/components/dialog')}
            class="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <span>Browse components</span>
          </a>
        </div>
      </section>

      <section class="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
          <div class="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5 text-xs">
            <span class="font-medium text-[var(--fg)]">Dialog</span>
            <a
              href={withBase('/components/dialog')}
              class="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              <span>Docs</span>
              <span class="i-lucide:arrow-up-right size-3.5" />
            </a>
          </div>
          <div class="demo-stage-grid flex min-h-52 items-center justify-center p-8">
            <BasicDialogDemo />
          </div>
        </div>

        <div class="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
          <div class="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5 text-xs">
            <span class="font-medium text-[var(--fg)]">Select</span>
            <a
              href={withBase('/components/select')}
              class="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              <span>Docs</span>
              <span class="i-lucide:arrow-up-right size-3.5" />
            </a>
          </div>
          <div class="demo-stage-grid flex min-h-52 items-center justify-center p-8">
            <BasicSelectDemo />
          </div>
        </div>
      </section>

      <section class="mt-20 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-12 md:grid-cols-3">
        <div>
          <div class="mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)]">
            <span class="i-lucide:accessibility size-4" />
          </div>
          <h2 class="text-base font-semibold text-[var(--fg)]">Accessible by default</h2>
          <p class="mt-2 text-sm leading-6 text-[var(--fg-muted)]">
            Full WAI-ARIA roles, focus containment, nested overlay stack coordination, scroll
            locking, and typeahead navigation baked into every primitive.
          </p>
        </div>

        <div>
          <div class="mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)]">
            <span class="i-lucide:paintbrush size-4" />
          </div>
          <h2 class="text-base font-semibold text-[var(--fg)]">Unstyled &amp; UnoCSS ready</h2>
          <p class="mt-2 text-sm leading-6 text-[var(--fg-muted)]">
            Zero shipped CSS. Style every state with{' '}
            <code class="docs-inline-code">data-[open]</code>,{' '}
            <code class="docs-inline-code">data-[starting-style]</code>, CSS variables, or
            functional <code class="docs-inline-code">class</code> props.
          </p>
        </div>

        <div>
          <div class="mb-3 inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)]">
            <span class="i-lucide:zap size-4" />
          </div>
          <h2 class="text-base font-semibold text-[var(--fg)]">Native SolidJS 2.0</h2>
          <p class="mt-2 text-sm leading-6 text-[var(--fg-muted)]">
            Direct Solid 2 JSX, <code class="docs-inline-code">omit()</code> prop forwarding, native
            ref array flattening, and lazy state getters with zero wrapper proxies.
          </p>
        </div>
      </section>
    </div>
  )
}
