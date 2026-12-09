import { Resizable } from '@subf/ui/resizable'

const HANDLE_CLASS =
  "w-1.5 shrink-0 cursor-col-resize bg-neutral-200 transition-colors after:absolute after:-inset-x-2 after:inset-y-0 after:content-[''] hover:bg-neutral-400 data-[active]:bg-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-950 dark:bg-neutral-800 dark:hover:bg-neutral-600 dark:data-[active]:bg-neutral-400 dark:focus-visible:outline-white"

function CollapsibleSidebar() {
  const panel = Resizable.usePanel()

  return (
    <div class="flex h-full w-full flex-col items-center justify-center gap-2 p-2">
      <span class="text-xs font-medium text-neutral-600 dark:text-neutral-400">
        {panel.collapsed() ? 'Collapsed' : `${Math.round(panel.size())}%`}
      </span>
      <button
        type="button"
        onClick={() => (panel.collapsed() ? panel.expand() : panel.collapse())}
        class="border border-neutral-300 bg-white px-2 py-1 text-xs font-medium text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
      >
        {panel.collapsed() ? 'Expand' : 'Collapse'}
      </button>
    </div>
  )
}

export function ResizableCollapsibleDemo() {
  return (
    <div class="h-48 w-full max-w-lg overflow-hidden border border-neutral-300 dark:border-neutral-700">
      <Resizable.Root defaultValue={{ nav: 30, main: 70 }} class="h-full w-full">
        <Resizable.Panel
          id="nav"
          min={20}
          collapsible
          collapsedSize={10}
          class="overflow-hidden bg-neutral-50 dark:bg-neutral-900"
        >
          <CollapsibleSidebar />
        </Resizable.Panel>
        <Resizable.Handle class={HANDLE_CLASS} />
        <Resizable.Panel
          id="main"
          min={30}
          class="flex items-center justify-center bg-white text-sm font-medium text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"
        >
          Main
        </Resizable.Panel>
      </Resizable.Root>
    </div>
  )
}
