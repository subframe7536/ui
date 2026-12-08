import type { JSX } from '@solidjs/web'
import { Popover } from '@subf/ui/popover'
import { Tabs } from '@subf/ui/tabs'

import { withBase } from '../../base'
import { CodeBlock } from '../CodeBlock'

const USAGE_CODE = `import { Popover } from '@subf/ui/popover'

export function InfoPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger class="rounded-lg border px-3 py-1.5 text-sm">
        Shipping info
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={8}>
          <Popover.Popup class="w-64 rounded-xl border bg-white p-4 shadow-lg">
            <Popover.Title class="font-semibold">Free shipping</Popover.Title>
            <Popover.Description class="mt-1 text-sm text-gray-600">
              Orders over $50 arrive in 3–5 business days.
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}`

const STYLING_CODE = `/* Style any open, pressed, or transition state with data-* attributes */
<Popover.Popup
  class="
    rounded-xl border bg-white p-4 shadow-lg
    transition-[transform,opacity] duration-150
    data-[starting-style]:(scale-95 opacity-0)
    data-[ending-style]:(scale-95 opacity-0)
  "
/>`

export function CodePreview(): JSX.Element {
  return (
    <section class="mt-20 border-t border-[var(--color-border)] pt-16">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div class="max-w-2xl">
          <h2 class="text-[1.5rem] font-bold tracking-[-0.02em] text-[var(--color-foreground)] sm:text-[1.75rem]">
            Simple, readable code
          </h2>
          <p class="mt-2 text-[0.9375rem] leading-6 text-[var(--gray-t1)]">
            Every component splits into clear, composable parts. Add your own classes, style states
            with <code class="docs-inline-code">data-*</code> attributes, and ship without fighting
            hidden CSS overrides.
          </p>
        </div>
        <a
          href={withBase('/handbook/styling')}
          class="inline-flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-[var(--color-foreground)] underline decoration-[var(--gray-c3)] underline-offset-4 transition-colors hover:decoration-[var(--color-foreground)]"
        >
          <span>Read the Styling guide</span>
          <span class="i-lucide:arrow-right size-4" />
        </a>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="flex flex-col items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--gray-s1)] p-8 lg:col-span-5">
          <Popover.Root>
            <Popover.Trigger class="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-content)] px-4 text-[0.875rem] font-medium text-[var(--color-foreground)] shadow-[var(--shadow-1)] select-none transition-colors hover:bg-[var(--gray-s2)] focus-visible:(outline-2 outline-[var(--gray-t2)] outline-offset-2)">
              <span class="i-lucide:package size-4 text-[var(--gray-t1)]" />
              <span>Shipping info</span>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner sideOffset={8} class="z-40 outline-none">
                <Popover.Popup class="w-64 origin-[var(--transform-origin)] rounded-[10px] border border-[var(--color-border)] bg-[var(--color-popup)] p-4 text-[var(--color-foreground)] shadow-[var(--shadow-4)] transition-[transform,opacity] duration-150 ease-out data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
                  <Popover.Title class="text-[0.875rem] font-semibold text-[var(--color-foreground)]">
                    Free shipping
                  </Popover.Title>
                  <Popover.Description class="mt-1 text-[0.8125rem] leading-5 text-[var(--gray-t1)]">
                    Orders over $50 arrive in 3–5 business days at no extra cost.
                  </Popover.Description>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
          <p class="mt-4 text-center text-[0.75rem] text-[var(--gray-t1)]">
            Click to try it live — press Esc or click outside to close.
          </p>
        </div>

        <div class="min-w-0 lg:col-span-7">
          <Tabs.Root defaultValue="usage">
            <Tabs.List class="mb-2 inline-flex gap-1 rounded-[8px] border border-[var(--color-border)] bg-[var(--gray-s2)] p-1">
              <Tabs.Tab
                value="usage"
                class="rounded-[6px] px-3 py-1 text-[0.8125rem] font-medium text-[var(--gray-t1)] outline-none select-none transition-colors hover:text-[var(--color-foreground)] data-[active]:(bg-[var(--color-content)] text-[var(--color-foreground)] shadow-[var(--shadow-1)]) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)"
              >
                Component parts
              </Tabs.Tab>
              <Tabs.Tab
                value="styling"
                class="rounded-[6px] px-3 py-1 text-[0.8125rem] font-medium text-[var(--gray-t1)] outline-none select-none transition-colors hover:text-[var(--color-foreground)] data-[active]:(bg-[var(--color-content)] text-[var(--color-foreground)] shadow-[var(--shadow-1)]) focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-1)"
              >
                States &amp; animation
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="usage" class="[&[hidden]]:hidden [&>.codeblock-root]:my-0">
              <CodeBlock code={USAGE_CODE} lang="tsx" title="InfoPopover.tsx" />
            </Tabs.Panel>
            <Tabs.Panel value="styling" class="[&[hidden]]:hidden [&>.codeblock-root]:my-0">
              <CodeBlock code={STYLING_CODE} lang="tsx" title="Styling with data-* attributes" />
            </Tabs.Panel>
          </Tabs.Root>
        </div>
      </div>
    </section>
  )
}
