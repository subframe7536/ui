import { Toolbar } from '@subf/ui/toolbar'

export function ToolbarBasicDemo() {
  return (
    <Toolbar.Root
      aria-label="Formatting options"
      class="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1 shadow-xs dark:border-neutral-800 dark:bg-neutral-950"
    >
      <Toolbar.Group aria-label="Text style" class="flex items-center gap-0.5">
        <Toolbar.Button class="rounded px-2.5 py-1 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800">
          B
        </Toolbar.Button>
        <Toolbar.Button class="rounded px-2.5 py-1 text-sm italic text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800">
          I
        </Toolbar.Button>
        <Toolbar.Button class="rounded px-2.5 py-1 text-sm underline text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800">
          U
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator class="mx-1 h-5 w-px bg-neutral-200 dark:bg-neutral-800" />
      <Toolbar.Link
        href="#docs"
        onClick={(e) => e.preventDefault()}
        class="rounded px-2.5 py-1 text-sm text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
      >
        Docs
      </Toolbar.Link>
    </Toolbar.Root>
  )
}
