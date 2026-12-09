import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

export interface CalloutProps {
  title?: string
  type?: 'info' | 'tip' | 'warning'
  children?: JSX.Element
}

const ICON_BY_TYPE = {
  info: 'i-lucide:info text-(--color-foreground)',
  tip: 'i-lucide:sparkles text-(--green-t1)',
  warning: 'i-lucide:alert-triangle text-(--poppy-t1)',
} as const

export function Callout(props: CalloutProps): JSX.Element {
  const variant = () => props.type ?? 'info'

  return (
    <div class="my-5 flex gap-3 rounded-xl border border-(--color-border) bg-(--gray-s2) p-4 text-sm leading-5 text-(--gray-t1)">
      <span class={`mt-0.5 size-4 shrink-0 ${ICON_BY_TYPE[variant()]}`} />
      <div class="min-w-0 flex-1 [&>p]:(mb-0 text-sm leading-5) [&>p]:text-(--gray-t1)">
        <Show when={props.title}>
          <div class="mb-1 font-bold text-(--color-foreground)">{props.title}</div>
        </Show>
        {props.children}
      </div>
    </div>
  )
}
