/* oxlint-disable subf/solid-no-innerhtml -- renders build-time Shiki HTML */
import type { JSX } from '@solidjs/web'
import { Show, createSignal } from 'solid-js'

export interface CodeBlockProps {
  html?: string
  code?: string
  lang?: string
  title?: string
  embedded?: boolean
}

export function CodeBlock(props: CodeBlockProps): JSX.Element {
  const [copied, setCopied] = createSignal(false)

  const handleCopy = async () => {
    if (!props.code || typeof navigator === 'undefined' || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(props.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures in non-secure contexts.
    }
  }

  return (
    <div
      class={
        props.embedded
          ? 'relative bg-[var(--bg-subtle)]'
          : 'my-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]'
      }
    >
      <Show when={props.title || (!props.embedded && props.lang)}>
        <div class="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 text-xs text-[var(--fg-muted)]">
          <span class="font-mono font-medium text-[var(--fg)]">{props.title ?? props.lang}</span>
          <Show when={props.code}>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy code"
              class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs text-[var(--fg-muted)] transition-colors hover:(bg-[var(--bg-hover)] text-[var(--fg)]) focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
            >
              <span
                class={
                  copied()
                    ? 'i-lucide:check size-3.5 text-emerald-600 dark:text-emerald-400'
                    : 'i-lucide:copy size-3.5'
                }
              />
              <span>{copied() ? 'Copied' : 'Copy'}</span>
            </button>
          </Show>
        </div>
      </Show>

      <div class="relative">
        <Show when={!props.title && (props.embedded || !props.lang) && props.code}>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            class="absolute right-2.5 top-2.5 z-10 inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-1 text-xs text-[var(--fg-muted)] shadow-[var(--shadow-sm)] transition-colors hover:(bg-[var(--bg-hover)] text-[var(--fg)]) focus-visible:(outline-2 outline-[var(--ring)] outline-offset-1)"
          >
            <span
              class={
                copied()
                  ? 'i-lucide:check size-3.5 text-emerald-600 dark:text-emerald-400'
                  : 'i-lucide:copy size-3.5'
              }
            />
            <span>{copied() ? 'Copied' : 'Copy'}</span>
          </button>
        </Show>

        <Show
          when={props.html}
          fallback={
            <pre class="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed text-[var(--fg)]">
              <code>{props.code}</code>
            </pre>
          }
        >
          {(html) => <div class="overflow-x-auto p-4" innerHTML={html()} />}
        </Show>
      </div>
    </div>
  )
}
