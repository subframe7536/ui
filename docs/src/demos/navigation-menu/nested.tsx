import { NavigationMenu } from '@subf/ui/navigation-menu'

export function NavigationMenuNestedDemo() {
  return (
    <NavigationMenu.Root class="relative w-max rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-950">
      <NavigationMenu.List class="flex items-center gap-1">
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger class="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 data-[popup-open]:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:data-[popup-open]:bg-neutral-900">
            Products
            <NavigationMenu.Icon class="transition-transform data-[popup-open]:rotate-180">
              <span class="i-lucide:chevron-down size-3.5" />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content class="w-64 p-3">
            <NavigationMenu.Root orientation="vertical" defaultValue="primitives">
              <NavigationMenu.List class="flex flex-col gap-1">
                <NavigationMenu.Item value="primitives">
                  <NavigationMenu.Trigger class="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900">
                    <span>Primitives</span>
                    <span class="i-lucide:chevron-right size-3.5" />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content class="w-52 p-2">
                    <NavigationMenu.Link
                      href="#dialog"
                      class="block rounded-md px-2.5 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      Dialog
                    </NavigationMenu.Link>
                    <NavigationMenu.Link
                      href="#select"
                      class="block rounded-md px-2.5 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      Select
                    </NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>
              <NavigationMenu.Portal>
                <NavigationMenu.Positioner side="right" sideOffset={8} class="z-50 outline-none">
                  <NavigationMenu.Popup class="rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
                    <NavigationMenu.Viewport />
                  </NavigationMenu.Popup>
                </NavigationMenu.Positioner>
              </NavigationMenu.Portal>
            </NavigationMenu.Root>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link
            href="#docs"
            class="inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
          >
            Docs
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={8} class="z-50 outline-none">
          <NavigationMenu.Popup class="rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}
