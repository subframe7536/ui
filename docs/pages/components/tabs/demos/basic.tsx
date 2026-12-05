import { Tabs } from '@subf/ui/tabs'

export function TabsBasicDemo() {
  return (
    <Tabs.Root defaultValue="overview" class="w-full max-w-md">
      <Tabs.List class="relative flex gap-1 border-b border-neutral-200 dark:border-neutral-800">
        <Tabs.Tab
          value="overview"
          class="px-3 py-2 text-sm font-medium text-neutral-600 data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-neutral-50"
        >
          Overview
        </Tabs.Tab>
        <Tabs.Tab
          value="projects"
          class="px-3 py-2 text-sm font-medium text-neutral-600 data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-neutral-50"
        >
          Projects
        </Tabs.Tab>
        <Tabs.Tab
          value="account"
          class="px-3 py-2 text-sm font-medium text-neutral-600 data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-neutral-50"
        >
          Account
        </Tabs.Tab>
        <Tabs.Indicator class="absolute bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-neutral-900 transition-all dark:bg-neutral-100" />
      </Tabs.List>
      <Tabs.Panel value="overview" class="py-3 text-sm text-neutral-600 dark:text-neutral-300">
        Summary of recent activity and system health.
      </Tabs.Panel>
      <Tabs.Panel value="projects" class="py-3 text-sm text-neutral-600 dark:text-neutral-300">
        Manage active repositories and deployment environments.
      </Tabs.Panel>
      <Tabs.Panel value="account" class="py-3 text-sm text-neutral-600 dark:text-neutral-300">
        Configure profile settings, API tokens, and notifications.
      </Tabs.Panel>
    </Tabs.Root>
  )
}
