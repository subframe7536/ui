import { Progress } from '@subf/ui/progress'
import { createSignal } from 'solid-js'

export function ProgressBasicDemo() {
  const [value, setValue] = createSignal<number | null>(45)

  return (
    <div class="w-full max-w-xs space-y-3">
      <Progress.Root value={value()} class="grid grid-cols-2 gap-y-2">
        <Progress.Label class="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Exporting data
        </Progress.Label>
        <Progress.Value class="text-right text-sm tabular-nums text-zinc-600 dark:text-zinc-400" />
        <Progress.Track class="col-span-full h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <Progress.Indicator class="bg-zinc-900 transition-all duration-300 dark:bg-zinc-100" />
        </Progress.Track>
      </Progress.Root>
      <div class="flex gap-2">
        <button
          type="button"
          onClick={() => setValue((v) => Math.min(100, (v ?? 0) + 15))}
          class="px-2.5 py-1 text-xs rounded border border-zinc-300 dark:border-zinc-700 cursor-pointer"
        >
          +15%
        </button>
        <button
          type="button"
          onClick={() => setValue(null)}
          class="px-2.5 py-1 text-xs rounded border border-zinc-300 dark:border-zinc-700 cursor-pointer"
        >
          Indeterminate
        </button>
      </div>
    </div>
  )
}
