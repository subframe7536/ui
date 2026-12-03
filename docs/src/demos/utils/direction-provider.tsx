import type { JSX } from '@solidjs/web'
import { DirectionProvider, useDirection } from '@subf/ui/direction-provider'
import type { TextDirection } from '@subf/ui/direction-provider'
import { createSignal } from 'solid-js'

function DirectionBadge(): JSX.Element {
  const direction = useDirection()
  return (
    <span class="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--fg)]">
      useDirection(): {direction()}
    </span>
  )
}

export function DirectionProviderDemo(): JSX.Element {
  const [dir, setDir] = createSignal<TextDirection>('ltr')

  return (
    <DirectionProvider direction={dir()}>
      <div dir={dir()} class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setDir((prev) => (prev === 'ltr' ? 'rtl' : 'ltr'))}
          class="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)]"
        >
          Toggle direction ({dir().toUpperCase()})
        </button>
        <DirectionBadge />
      </div>
    </DirectionProvider>
  )
}
