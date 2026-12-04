import { Meter } from '@subf/ui/meter'

export function MeterBasicDemo() {
  return (
    <Meter.Root value={64} class="w-full max-w-xs grid grid-cols-2 gap-y-2">
      <Meter.Label class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
        Storage used
      </Meter.Label>
      <Meter.Value class="text-right text-sm tabular-nums text-zinc-600 dark:text-zinc-400" />
      <Meter.Track class="col-span-full h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <Meter.Indicator class="bg-zinc-900 dark:bg-zinc-100" />
      </Meter.Track>
    </Meter.Root>
  )
}
