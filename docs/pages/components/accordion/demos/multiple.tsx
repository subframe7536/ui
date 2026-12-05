import { Accordion } from '@subf/ui/accordion'
import { For } from 'solid-js'

const ITEMS = [
  {
    value: 'what',
    title: 'What is @subf/ui?',
    content:
      'An unstyled, accessible SolidJS 2.0 component library aligned with Base UI semantics.',
  },
  {
    value: 'styling',
    title: 'How do I style components?',
    content:
      'Use UnoCSS, Tailwind CSS, CSS Modules, or plain CSS targeting data-* attributes and CSS variables.',
  },
  {
    value: 'a11y',
    title: 'Can multiple panels stay open?',
    content: 'Yes. Pass the multiple prop to Accordion.Root to open several panels at once.',
  },
]

export function AccordionMultipleDemo() {
  return (
    <Accordion.Root
      multiple
      defaultValue={['what', 'styling']}
      class="w-full max-w-md divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <For each={ITEMS}>
        {(item) => (
          <Accordion.Item value={item.value}>
            <Accordion.Header>
              <Accordion.Trigger class="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
                <span>{item.title}</span>
                <span class="i-lucide:chevron-down size-4 transition-transform [[data-panel-open]>&]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel class="px-4 pb-3 text-sm text-neutral-600 dark:text-neutral-300">
              {item.content}
            </Accordion.Panel>
          </Accordion.Item>
        )}
      </For>
    </Accordion.Root>
  )
}
