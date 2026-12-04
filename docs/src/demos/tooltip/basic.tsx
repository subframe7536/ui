import type { JSX } from '@solidjs/web'
import { Tooltip } from '@subf/ui/tooltip'

export function BasicTooltipDemo(): JSX.Element {
  return (
    <Tooltip.Provider>
      <div class="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shadow-[var(--shadow-sm)]">
        <Tooltip.Root>
          <Tooltip.Trigger
            aria-label="Bold"
            class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-sm font-bold text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
          >
            B
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={8}>
              <Tooltip.Popup class="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[instant]:duration-0">
                <Tooltip.Arrow class="size-2 rotate-45 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1" />
                Bold
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger
            aria-label="Italic"
            class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-sm italic text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
          >
            I
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={8}>
              <Tooltip.Popup class="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[instant]:duration-0">
                <Tooltip.Arrow class="size-2 rotate-45 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1" />
                Italic
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Tooltip.Root>
          <Tooltip.Trigger
            aria-label="Underline"
            class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-sm underline text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
          >
            U
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={8}>
              <Tooltip.Popup class="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[instant]:duration-0">
                <Tooltip.Arrow class="size-2 rotate-45 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)] data-[side=top]:-bottom-1 data-[side=bottom]:-top-1" />
                Underline
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  )
}
