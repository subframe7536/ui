import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

export interface CalloutProps {
  title?: string
  type?: 'info' | 'tip' | 'warning'
  children?: JSX.Element
}

const ICON_BY_TYPE = {
  info: 'i-lucide:info text-[var(--fg)]',
  tip: 'i-lucide:sparkles text-emerald-600 dark:text-emerald-400',
  warning: 'i-lucide:alert-triangle text-amber-600 dark:text-amber-400',
} as const

export function Callout(props: CalloutProps): JSX.Element {
  const variant = () => props.type ?? 'info'

  return (
    <div class="my-5 flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-sm text-[var(--fg-muted)]">
      <span class={`mt-0.5 size-4 shrink-0 ${ICON_BY_TYPE[variant()]}`} />
      <div class="min-w-0 flex-1 [&>p]:mb-0">
        <Show when={props.title}>
          <div class="mb-1 font-semibold text-[var(--fg)]">{props.title}</div>
        </Show>
        {props.children}
      </div>
    </div>
  )
}
