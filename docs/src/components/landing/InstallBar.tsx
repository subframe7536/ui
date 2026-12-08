import type { JSX } from '@solidjs/web'
import { For, createSignal } from 'solid-js'

const MANAGERS = [
  { id: 'pnpm', label: 'pnpm', command: 'pnpm add @subf/ui solid-js @solidjs/web' },
  { id: 'npm', label: 'npm', command: 'npm install @subf/ui solid-js @solidjs/web' },
  { id: 'bun', label: 'bun', command: 'bun add @subf/ui solid-js @solidjs/web' },
] as const

export function InstallBar(): JSX.Element {
  const [selected, setSelected] = createSignal<(typeof MANAGERS)[number]['id']>('pnpm')
  const [copied, setCopied] = createSignal(false)

  const currentCommand = () =>
    MANAGERS.find((item) => item.id === selected())?.command ?? MANAGERS[0].command

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(currentCommand())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard errors in restricted environments.
    }
  }

  return (
    <div class="mt-6 max-w-xl rounded-[10px] border border-[var(--color-border)] bg-[var(--gray-s2)]">
      <div class="flex items-center justify-between border-b border-[var(--color-border)] px-3 py-1.5">
        <div class="flex items-center gap-1" role="group" aria-label="Package manager">
          <For each={MANAGERS}>
            {(item) => (
              <button
                type="button"
                onClick={() => setSelected(item.id)}
                data-active={selected() === item.id || undefined}
                class="rounded-[6px] px-2 py-0.5 text-[0.75rem] font-medium text-[var(--gray-t1)] transition-colors hover:text-[var(--color-foreground)] data-[active]:(bg-[var(--color-content)] text-[var(--color-foreground)] shadow-[var(--shadow-1)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-1)"
              >
                {item.label}
              </button>
            )}
          </For>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied() ? 'Copied install command' : 'Copy install command'}
          class="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-[0.75rem] text-[var(--gray-t1)] transition-colors hover:(bg-[var(--gray-c1)] text-[var(--color-foreground)]) focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-1)"
        >
          <span
            class={
              copied() ? 'i-lucide:check size-3.5 text-[var(--green-t1)]' : 'i-lucide:copy size-3.5'
            }
          />
          <span>{copied() ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div class="overflow-x-auto px-3.5 py-2.5 font-mono text-[0.8125rem] leading-5 text-[var(--color-foreground)]">
        <code>
          <span class="mr-2 select-none text-[var(--gray-p1)]">$</span>
          {currentCommand()}
        </code>
      </div>
    </div>
  )
}
