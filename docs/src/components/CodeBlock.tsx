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

  const showPanel = () => !props.embedded && Boolean(props.title || props.lang)

  return (
    <div
      class={
        props.embedded
          ? 'codeblock-root relative w-full'
          : 'codeblock-root my-5 self-stretch rounded-[12px] border border-[var(--color-border)] bg-[var(--color-content)]'
      }
    >
      <Show when={showPanel()}>
        <div class="codeblock-header flex h-9 items-center justify-between gap-4 overflow-x-auto whitespace-nowrap rounded-t-[11px] border-b border-[var(--color-border)] bg-[var(--gray-s2)] pl-3 pr-1 text-[0.875rem] leading-none text-[var(--gray-t2)]">
          <span class="font-normal text-[var(--gray-t2)]">{props.title ?? props.lang}</span>
          <Show when={props.code}>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied() ? 'Copied' : 'Copy code'}
              title={copied() ? 'Copied' : 'Copy'}
              class="docs-ghost-icon-btn"
            >
              <span
                class={
                  copied()
                    ? 'i-lucide:check size-3.5 text-[var(--green-t1)]'
                    : 'i-lucide:copy size-3.5'
                }
              />
            </button>
          </Show>
        </div>
      </Show>

      <div class="relative">
        <Show when={props.code}>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied() ? 'Copied' : 'Copy code'}
            title={copied() ? 'Copied' : 'Copy'}
            class={
              showPanel()
                ? 'codeblock-floating-copy docs-ghost-icon-btn hidden absolute right-2 top-2 z-10'
                : 'codeblock-floating-copy docs-ghost-icon-btn absolute right-2 top-2 z-10'
            }
          >
            <span
              class={
                copied()
                  ? 'i-lucide:check size-3.5 text-[var(--green-t1)]'
                  : 'i-lucide:copy size-3.5'
              }
            />
          </button>
        </Show>

        <Show
          when={props.html}
          fallback={
            <pre class="overflow-x-auto overscroll-x-contain py-2 font-mono text-[0.8125rem] leading-5 text-[var(--color-foreground)]">
              <code class="block px-3">{props.code}</code>
            </pre>
          }
        >
          {(html) => (
            <div
              class={
                props.embedded
                  ? 'overflow-x-auto overscroll-x-contain'
                  : showPanel()
                    ? 'overflow-x-auto overscroll-x-contain rounded-b-[11px]'
                    : 'overflow-x-auto overscroll-x-contain rounded-[11px]'
              }
              innerHTML={html()}
            />
          )}
        </Show>
      </div>
    </div>
  )
}
