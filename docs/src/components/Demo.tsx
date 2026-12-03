import type { JSX } from '@solidjs/web'
import { Show, createSignal } from 'solid-js'

export interface DemoProps {
  preview: JSX.Element
  title?: string
  defaultOpen?: boolean
  children?: JSX.Element
}

export function Demo(props: DemoProps): JSX.Element {
  const [open, setOpen] = createSignal(Boolean(props.defaultOpen))

  return (
    <div class="my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
      <div class="demo-stage-grid flex min-h-48 items-center justify-center p-8 sm:p-12">
        {props.preview}
      </div>

      <Show when={props.children}>
        <div class="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2">
          <span class="text-xs font-medium text-[var(--fg-muted)]">
            {props.title ?? 'UnoCSS + SolidJS 2.0'}
          </span>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-hover)] text-[var(--fg)]) focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
          >
            <span class={open() ? 'i-lucide:chevron-up size-3.5' : 'i-lucide:code-2 size-3.5'} />
            <span>{open() ? 'Hide code' : 'Show code'}</span>
          </button>
        </div>

        <Show when={open()}>
          <div class="border-t border-[var(--border)] [&>div]:(my-0 rounded-none border-0)">
            {props.children}
          </div>
        </Show>
      </Show>
    </div>
  )
}
