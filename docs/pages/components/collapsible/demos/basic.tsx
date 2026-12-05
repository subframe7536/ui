import { Collapsible } from '@subf/ui/collapsible'

export function CollapsibleBasicDemo() {
  return (
    <Collapsible.Root class="w-full max-w-sm rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <Collapsible.Trigger class="flex w-full items-center justify-between px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:text-neutral-100 dark:hover:bg-neutral-900">
        <span>Recovery keys</span>
        <span class="text-xs text-neutral-500">Toggle</span>
      </Collapsible.Trigger>
      <Collapsible.Panel class="overflow-hidden border-t border-neutral-200 px-4 py-3 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
        Store these backup codes in a secure password manager in case you lose access to your
        device.
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
