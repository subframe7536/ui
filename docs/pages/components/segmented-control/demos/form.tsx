import { SegmentedControl } from '@subf/ui/segmented-control'
import { createSignal, Show } from 'solid-js'

const rootClass =
  'relative isolate inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-neutral-900'

const indicatorClass =
  'pointer-events-none absolute -z-1 rounded-sm bg-white shadow-xs top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height) transition-[top,left,width,height] duration-200 ease-out data-[activation-direction=none]:transition-none opacity-0 data-[visible]:opacity-100 dark:bg-neutral-800'

const itemClass =
  'relative z-1 flex h-8 items-center justify-center rounded-sm bg-transparent px-3 text-sm font-medium text-neutral-600 outline-none select-none transition-colors hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-neutral-950 data-[checked]:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white dark:data-[checked]:text-white'

export function SegmentedControlFormDemo() {
  const [submitted, setSubmitted] = createSignal<string | null>(null)

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget as HTMLFormElement)
    setSubmitted(
      `theme=${String(formData.get('theme'))}, density=${String(formData.get('density'))}`,
    )
  }

  return (
    <form
      class="flex w-full max-w-sm flex-col items-start gap-4"
      onSubmit={handleSubmit}
      onReset={() => setSubmitted(null)}
    >
      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Theme</span>
        <SegmentedControl.Root
          aria-label="Theme"
          name="theme"
          defaultValue="light"
          required
          class={rootClass}
        >
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="light" class={itemClass}>
            Light
          </SegmentedControl.Item>
          <SegmentedControl.Item value="dark" class={itemClass}>
            Dark
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div class="flex flex-col gap-1.5">
        <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">Density</span>
        <SegmentedControl.Root
          aria-label="Density"
          name="density"
          defaultValue="comfortable"
          class={rootClass}
        >
          <SegmentedControl.Indicator class={indicatorClass} />
          <SegmentedControl.Item value="comfortable" class={itemClass}>
            Comfortable
          </SegmentedControl.Item>
          <SegmentedControl.Item value="compact" class={itemClass}>
            Compact
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="submit"
          class="h-8 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Save
        </button>
        <button
          type="reset"
          class="h-8 rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
        >
          Reset
        </button>
      </div>

      <p
        class="min-h-4 text-xs leading-4 text-neutral-600 dark:text-neutral-400"
        aria-live="polite"
      >
        <Show when={submitted()} fallback="Not submitted yet.">
          {(value) => (
            <>
              Submitted: <span class="font-mono text-neutral-950 dark:text-white">{value()}</span>
            </>
          )}
        </Show>
      </p>
    </form>
  )
}
