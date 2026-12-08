import type { JSX } from '@solidjs/web'
import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const FAQ_ITEMS = [
  {
    question: 'Does @subf/ui work with my styling library?',
    answer:
      'Yes. @subf/ui ships zero CSS files, so you can style every part with UnoCSS, Tailwind CSS, CSS Modules, or plain CSS. Each component exposes clean data-* state attributes and CSS variables for positioning and sizing.',
  },
  {
    question: 'Does it support SolidJS 1.x?',
    answer:
      'No. @subf/ui is built specifically for SolidJS 2.0 and uses Solid 2 JSX and fine-grained reactivity directly so there is no legacy compatibility layer.',
  },
  {
    question: 'Will it bloat my bundle size?',
    answer:
      'No. Every component has its own subpath entry (such as @subf/ui/dialog or @subf/ui/select) with sideEffects: false, so your bundler only includes the pieces you actually import. The only runtime dependency is @floating-ui/dom.',
  },
  {
    question: 'How do enter and exit animations work?',
    answer:
      'Components add data-starting-style and data-ending-style attributes during mount and unmount, letting you write smooth CSS transitions or keyframe animations without extra JavaScript animation wrappers.',
  },
  {
    question: 'Is @subf/ui free for commercial projects?',
    answer:
      'Yes. @subf/ui is completely open source under the MIT license and free to use in personal and commercial projects.',
  },
] as const

export function LandingFaq(): JSX.Element {
  return (
    <section class="mt-20 border-t border-[var(--color-border)] pt-16">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 class="text-[1.5rem] font-bold tracking-[-0.02em] text-[var(--color-foreground)] sm:text-[1.75rem]">
            Common questions
          </h2>
          <p class="mt-2 text-[0.9375rem] leading-6 text-[var(--gray-t1)]">
            Quick answers before you install. Built with our own{' '}
            <code class="docs-inline-code">Accordion</code> component.
          </p>
        </div>

        <div class="lg:col-span-8">
          <Accordion.Root class="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            <For each={FAQ_ITEMS}>
              {(item) => (
                <Accordion.Item>
                  <Accordion.Header>
                    <Accordion.Trigger class="group flex w-full items-center justify-between gap-4 py-4 text-left text-[0.9375rem] font-medium text-[var(--color-foreground)] select-none transition-colors hover:text-[var(--gray-t1)] focus-visible:(outline-2 outline-[var(--gray-t2)] -outline-offset-2 rounded-[6px])">
                      <span>{item.question}</span>
                      <span class="i-lucide:plus size-4 shrink-0 text-[var(--gray-t1)] transition-transform duration-150 group-data-[panel-open]:rotate-45" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel class="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-150 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0">
                    <p class="pb-4 pr-8 text-[0.875rem] leading-6 text-[var(--gray-t1)]">
                      {item.answer}
                    </p>
                  </Accordion.Panel>
                </Accordion.Item>
              )}
            </For>
          </Accordion.Root>
        </div>
      </div>
    </section>
  )
}
