import { Toggle } from '@subf/ui/toggle'
import { ToggleGroup } from '@subf/ui/toggle-group'
import { createSignal } from 'solid-js'

export function ToggleGroupMultipleDemo() {
  const [formats, setFormats] = createSignal<Array<string>>(['bold'])

  return (
    <div class="flex flex-col items-center gap-2">
      <ToggleGroup
        multiple
        value={formats()}
        onValueChange={(next) => setFormats(next)}
        aria-label="Text formatting"
        class="inline-flex rounded-lg border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <Toggle
          value="bold"
          aria-label="Bold"
          class="flex size-8 items-center justify-center rounded-md text-sm font-bold text-neutral-700 data-[pressed]:(bg-white text-neutral-950 shadow-sm) dark:text-neutral-300 dark:data-[pressed]:(bg-neutral-800 text-white)"
        >
          B
        </Toggle>
        <Toggle
          value="italic"
          aria-label="Italic"
          class="flex size-8 items-center justify-center rounded-md text-sm italic text-neutral-700 data-[pressed]:(bg-white text-neutral-950 shadow-sm) dark:text-neutral-300 dark:data-[pressed]:(bg-neutral-800 text-white)"
        >
          I
        </Toggle>
        <Toggle
          value="underline"
          aria-label="Underline"
          class="flex size-8 items-center justify-center rounded-md text-sm underline text-neutral-700 data-[pressed]:(bg-white text-neutral-950 shadow-sm) dark:text-neutral-300 dark:data-[pressed]:(bg-neutral-800 text-white)"
        >
          U
        </Toggle>
      </ToggleGroup>
      <span class="text-xs text-neutral-500">
        Active: {formats().length > 0 ? formats().join(', ') : 'none'}
      </span>
    </div>
  )
}
