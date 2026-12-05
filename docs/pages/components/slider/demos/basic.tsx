import { Slider } from '@subf/ui/slider'

export function SliderBasicDemo() {
  return (
    <Slider.Root defaultValue={40} class="w-full max-w-xs space-y-2">
      <div class="flex items-center justify-between text-sm">
        <Slider.Label class="font-medium text-zinc-900 dark:text-zinc-100">Volume</Slider.Label>
        <Slider.Value class="tabular-nums text-zinc-600 dark:text-zinc-400" />
      </div>
      <Slider.Control class="flex w-full touch-none items-center py-3 select-none">
        <Slider.Track class="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800">
          <Slider.Indicator class="rounded-full bg-zinc-900 dark:bg-zinc-100" />
          <Slider.Thumb class="size-4 rounded-full border border-zinc-400 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-600 dark:bg-zinc-100" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}
