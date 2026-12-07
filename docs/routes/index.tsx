import type { JSX } from '@solidjs/web'
import { defineRoute } from 'solid-file-router'

import { withBase } from '../src/base'

export const route = defineRoute({
  metadata: {
    title: '@subf/ui — Native SolidJS 2.0 Unstyled UI Primitives',
    description:
      'Unstyled, accessible UI primitives built natively for SolidJS 2.0 with fine-grained reactivity, zero shipped CSS, and Base UI-inspired ergonomics.',
  },
})

export default function LandingPage(): JSX.Element {
  return (
    <div class="mx-auto max-w-[1040px] px-6 pb-24 pt-14 sm:px-10 sm:pt-24">
      <section class="max-w-3xl">
        <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--gray-s2)] px-3 py-1 text-[0.75rem] text-[var(--gray-t1)]">
          <span class="size-1.5 rounded-full bg-[var(--green-t1)]" />
          <span>Built natively for SolidJS 2.0</span>
        </div>

        <h1 class="text-4xl font-bold tracking-[-0.03em] text-[var(--color-foreground)] sm:text-[3.25rem] sm:leading-[1.08] [text-wrap:balance]">
          Unstyled UI primitives built natively for SolidJS 2.0
        </h1>

        <p class="mt-6 max-w-2xl text-[1.125rem] leading-7 text-[var(--gray-t1)]">
          <strong class="font-bold text-[var(--color-foreground)]">@subf/ui</strong> is a headless
          component library designed from the ground up for SolidJS 2.0&apos;s fine-grained
          reactivity and native JSX — adopting Base UI&apos;s familiar compound ergonomics and
          accessibility patterns without React-style adapter overhead.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={withBase('/overview/quick-start')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[var(--color-foreground)] px-4 text-[0.875rem] font-medium text-[var(--color-content)] transition-opacity hover:opacity-90 focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Quick Start</span>
            <span class="i-lucide:arrow-right size-4" />
          </a>
          <a
            href={withBase('/components/accordion')}
            class="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-4 text-[0.875rem] font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)"
          >
            <span>Browse Components</span>
          </a>
        </div>
      </section>

      <section class="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-12 md:grid-cols-3">
        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">Native SolidJS 2.0</h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            Direct Solid 2 JSX, fine-grained signals, <code class="docs-inline-code">omit()</code>{' '}
            prop forwarding, native ref arrays, and lazy state getters with zero wrapper proxies.
          </p>
        </div>

        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">
            Accessible by default
          </h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            WAI-ARIA roles, focus containment, nested overlay stack coordination, scroll locking,
            and keyboard navigation built into every primitive.
          </p>
        </div>

        <div>
          <h2 class="text-[1rem] font-bold text-[var(--color-foreground)]">
            Unstyled &amp; composable
          </h2>
          <p class="mt-2 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
            Zero shipped CSS. Style states with <code class="docs-inline-code">data-*</code>{' '}
            attributes, CSS variables, or functional <code class="docs-inline-code">class</code>{' '}
            props, and customize markup via <code class="docs-inline-code">render</code>.
          </p>
        </div>
      </section>
    </div>
  )
}
