import { Tabs } from '@subf/ui/tabs'

export function TabsAnimatedPanelsDemo() {
  return (
    <Tabs.Root
      defaultValue="overview"
      class="w-full max-w-md rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
    >
      <Tabs.List class="relative flex gap-1 border-b border-neutral-200 px-2 py-1.5 dark:border-neutral-800">
        <Tabs.Tab
          value="overview"
          class="relative z-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-white"
        >
          Overview
        </Tabs.Tab>
        <Tabs.Tab
          value="projects"
          class="relative z-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-white"
        >
          Projects
        </Tabs.Tab>
        <Tabs.Tab
          value="account"
          class="relative z-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors data-[active]:text-neutral-950 dark:text-neutral-400 dark:data-[active]:text-white"
        >
          Account
        </Tabs.Tab>
        <Tabs.Indicator class="pointer-events-none absolute top-1/2 left-0 z-0 h-7 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] -translate-y-1/2 rounded-md bg-neutral-100 transition-all duration-200 dark:bg-neutral-800" />
      </Tabs.List>

      <div class="overflow-hidden p-4">
        <Tabs.Panel
          value="overview"
          class="text-sm text-neutral-600 transition-all duration-200 data-[starting-style]:(translate-x-2 opacity-0) data-[ending-style]:(-translate-x-2 opacity-0) dark:text-neutral-300"
        >
          High-level summary of your workspace metrics and recent activity.
        </Tabs.Panel>
        <Tabs.Panel
          value="projects"
          class="text-sm text-neutral-600 transition-all duration-200 data-[starting-style]:(translate-x-2 opacity-0) data-[ending-style]:(-translate-x-2 opacity-0) dark:text-neutral-300"
        >
          Browse active repositories, deployments, and team permissions.
        </Tabs.Panel>
        <Tabs.Panel
          value="account"
          class="text-sm text-neutral-600 transition-all duration-200 data-[starting-style]:(translate-x-2 opacity-0) data-[ending-style]:(-translate-x-2 opacity-0) dark:text-neutral-300"
        >
          Manage profile settings, notification preferences, and billing.
        </Tabs.Panel>
      </div>
    </Tabs.Root>
  )
}
