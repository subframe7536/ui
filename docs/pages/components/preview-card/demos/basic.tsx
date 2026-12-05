import type { JSX } from '@solidjs/web'
import { PreviewCard } from '@subf/ui/preview-card'

export function BasicPreviewCardDemo(): JSX.Element {
  return (
    <PreviewCard.Root>
      <p class="max-w-md text-sm leading-relaxed text-[var(--fg)]">
        The principles of good{' '}
        <PreviewCard.Trigger
          href="https://en.wikipedia.org/wiki/Typography"
          class="font-medium text-[var(--fg)] underline decoration-[var(--fg-muted)] underline-offset-2 transition-colors hover:decoration-[var(--fg)] data-[popup-open]:decoration-[var(--fg)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2 rounded-sm)"
        >
          typography
        </PreviewCard.Trigger>{' '}
        remain essential in modern digital interfaces.
      </p>

      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={8} class="z-50 outline-none">
          <PreviewCard.Popup class="w-64 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <PreviewCard.Arrow class="size-2 rotate-45 border-[var(--border)] bg-[var(--bg-elevated)] data-[side=bottom]:(-top-1 border-l border-t) data-[side=top]:(-bottom-1 border-r border-b) data-[side=left]:(-right-1 border-t border-r) data-[side=right]:(-left-1 border-b border-l)" />
            <p class="text-sm font-semibold tracking-tight text-[var(--fg)]">Typography</p>
            <p class="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
              The art and technique of arranging type to make written language legible, readable,
              and appealing when displayed.
            </p>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  )
}
