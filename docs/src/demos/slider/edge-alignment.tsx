import { Slider } from '@subf/ui/slider'

export function SliderEdgeAlignmentDemo() {
  return (
    <Slider.Root
      defaultValue={50}
      thumbAlignment="edge"
      step={10}
      class="flex w-full max-w-xs flex-col gap-2"
    >
      <div class="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
        <span>Edge-aligned thumb (step: 10)</span>
        <Slider.Value class="font-mono font-medium text-neutral-900 dark:text-neutral-100" />
      </div>
      <Slider.Control class="relative flex h-6 touch-none select-none items-center">
        <Slider.Track class="relative h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800">
          <Slider.Indicator class="absolute h-full rounded-full bg-neutral-900 dark:bg-neutral-100" />
          <Slider.Thumb
            aria-label="Level"
            class="size-4 rounded-full border border-neutral-900 bg-white shadow dark:border-neutral-100 dark:bg-neutral-950"
          />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}
