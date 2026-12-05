import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

export interface CalloutProps {
  title?: string
  type?: 'info' | 'tip' | 'warning'
  children?: JSX.Element
}

const ICON_BY_TYPE = {
  info: 'i-lucide:info text-[var(--color-foreground)]',
  tip: 'i-lucide:sparkles text-[var(--green-t1)]',
  warning: 'i-lucide:alert-triangle text-[var(--poppy-t1)]',
} as const

export function Callout(props: CalloutProps): JSX.Element {
  const variant = () => props.type ?? 'info'

  return (
    <div class="my-5 flex gap-3 rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s2)] p-4 text-[0.875rem] leading-5 text-[var(--gray-t1)]">
      <span class={`mt-0.5 size-4 shrink-0 ${ICON_BY_TYPE[variant()]}`} />
      <div class="min-w-0 flex-1 [&>p]:(mb-0 text-[0.875rem] leading-5 text-[var(--gray-t1)])">
        <Show when={props.title}>
          <div class="mb-1 font-bold text-[var(--color-foreground)]">{props.title}</div>
        </Show>
        {props.children}
      </div>
    </div>
  )
}
