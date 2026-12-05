import type { JSX } from '@solidjs/web'
import { Select } from '@subf/ui/select'
import { For } from 'solid-js'

const TIMEZONES = [
  { label: 'UTC-11:00 — Pago Pago', value: 'Pacific/Pago_Pago' },
  { label: 'UTC-10:00 — Honolulu', value: 'Pacific/Honolulu' },
  { label: 'UTC-08:00 — Los Angeles', value: 'America/Los_Angeles' },
  { label: 'UTC-07:00 — Denver', value: 'America/Denver' },
  { label: 'UTC-06:00 — Chicago', value: 'America/Chicago' },
  { label: 'UTC-05:00 — New York', value: 'America/New_York' },
  { label: 'UTC-03:00 — São Paulo', value: 'America/Sao_Paulo' },
  { label: 'UTC+00:00 — London', value: 'Europe/London' },
  { label: 'UTC+01:00 — Berlin', value: 'Europe/Berlin' },
  { label: 'UTC+02:00 — Cairo', value: 'Africa/Cairo' },
  { label: 'UTC+04:00 — Dubai', value: 'Asia/Dubai' },
  { label: 'UTC+05:30 — Kolkata', value: 'Asia/Kolkata' },
  { label: 'UTC+07:00 — Bangkok', value: 'Asia/Bangkok' },
  { label: 'UTC+08:00 — Shanghai', value: 'Asia/Shanghai' },
  { label: 'UTC+09:00 — Tokyo', value: 'Asia/Tokyo' },
  { label: 'UTC+10:00 — Sydney', value: 'Australia/Sydney' },
  { label: 'UTC+12:00 — Auckland', value: 'Pacific/Auckland' },
] as const

export function ScrollableSelectDemo(): JSX.Element {
  return (
    <Select.Root items={TIMEZONES} defaultValue="Asia/Shanghai">
      <div class="flex flex-col gap-1.5">
        <Select.Label class="text-xs font-medium text-[var(--fg-muted)]">Time zone</Select.Label>
        <Select.Trigger class="inline-flex h-9 min-w-60 cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-sm text-[var(--fg)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
          <Select.Value placeholder="Choose a time zone" />
          <Select.Icon class="flex text-[var(--fg-muted)] transition-transform duration-150 data-[popup-open]:rotate-180">
            <span class="i-lucide:chevron-down size-4" />
          </Select.Icon>
        </Select.Trigger>
      </div>

      <Select.Portal>
        <Select.Positioner sideOffset={6} class="z-50 outline-none">
          <Select.Popup class="flex flex-col min-w-[var(--anchor-width)] data-[side=none]:min-w-[calc(var(--anchor-width)+1.75rem)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0) data-[side=none]:data-[starting-style]:(scale-100 opacity-100) data-[side=none]:transition-none">
            <Select.ScrollUpArrow class="flex h-6 shrink-0 cursor-default items-center justify-center border-b border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]">
              <span class="i-lucide:chevron-up size-3.5" />
            </Select.ScrollUpArrow>
            <Select.List class="min-h-0 max-h-52 flex-1 overflow-y-auto p-1 outline-none">
              <For each={TIMEZONES}>
                {(item) => (
                  <Select.Item
                    value={item.value}
                    class="grid cursor-pointer grid-cols-[1rem_1fr] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:(bg-[var(--accent)] text-[var(--accent-fg)])"
                  >
                    <Select.ItemIndicator class="col-start-1 flex items-center justify-center">
                      <span class="i-lucide:check size-3.5" />
                    </Select.ItemIndicator>
                    <Select.ItemText class="col-start-2">{item.label}</Select.ItemText>
                  </Select.Item>
                )}
              </For>
            </Select.List>
            <Select.ScrollDownArrow class="flex h-6 shrink-0 cursor-default items-center justify-center border-t border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]">
              <span class="i-lucide:chevron-down size-3.5" />
            </Select.ScrollDownArrow>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
