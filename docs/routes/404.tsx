import type { JSX } from '@solidjs/web'
import { defineRoute } from 'solid-file-router'

import { withBase } from '../src/base'

export const route = defineRoute({
  metadata: {
    title: 'Page Not Found — @subf/ui',
  },
})

export default function NotFoundPage(): JSX.Element {
  return (
    <div class="mx-auto flex max-w-lg flex-col items-center justify-center px-6 py-28 text-center">
      <div class="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--fg-subtle)]">
        404
      </div>
      <h1 class="text-2xl font-semibold tracking-tight text-[var(--fg)]">Page not found</h1>
      <p class="mt-2 text-sm text-[var(--fg-muted)]">
        The documentation page you requested does not exist or has been moved.
      </p>
      <a
        href={withBase('/overview/quick-start')}
        class="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
      >
        <span>Back to Quick Start</span>
        <span class="i-lucide:arrow-right size-4" />
      </a>
    </div>
  )
}
