import { NavigationMenu } from '@subf/ui/navigation-menu'

export function NavigationMenuNestedInlineDemo() {
  return (
    <NavigationMenu.Root class="relative w-max rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-950">
      <NavigationMenu.List class="flex items-center gap-1">
        <NavigationMenu.Item value="handbook">
          <NavigationMenu.Trigger class="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 data-[popup-open]:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:data-[popup-open]:bg-neutral-900">
            Handbook
            <NavigationMenu.Icon class="transition-transform data-[popup-open]:rotate-180">
              <span class="i-lucide:chevron-down size-3.5" />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content class="w-80 p-3">
            <NavigationMenu.Root
              orientation="vertical"
              defaultValue="styling"
              class="grid grid-cols-[7rem_1fr] gap-3"
            >
              <NavigationMenu.List class="flex flex-col gap-1 border-r border-neutral-200 pr-2 dark:border-neutral-800">
                <NavigationMenu.Item value="styling">
                  <NavigationMenu.Trigger class="w-full rounded-md px-2 py-1.5 text-left text-xs font-medium text-neutral-700 hover:bg-neutral-100 data-[popup-open]:(bg-neutral-900 text-white) dark:text-neutral-300 dark:hover:bg-neutral-900 dark:data-[popup-open]:(bg-neutral-100 text-neutral-900)">
                    Styling
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content class="flex flex-col gap-1">
                    <NavigationMenu.Link
                      href="#unocss"
                      class="rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      UnoCSS & Tailwind
                    </NavigationMenu.Link>
                    <NavigationMenu.Link
                      href="#css-vars"
                      class="rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      CSS Variables
                    </NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
                <NavigationMenu.Item value="animation">
                  <NavigationMenu.Trigger class="w-full rounded-md px-2 py-1.5 text-left text-xs font-medium text-neutral-700 hover:bg-neutral-100 data-[popup-open]:(bg-neutral-900 text-white) dark:text-neutral-300 dark:hover:bg-neutral-900 dark:data-[popup-open]:(bg-neutral-100 text-neutral-900)">
                    Animation
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content class="flex flex-col gap-1">
                    <NavigationMenu.Link
                      href="#starting-style"
                      class="rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      data-starting-style
                    </NavigationMenu.Link>
                    <NavigationMenu.Link
                      href="#ending-style"
                      class="rounded-md px-2 py-1 text-xs text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      data-ending-style
                    </NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>
              <NavigationMenu.Viewport />
            </NavigationMenu.Root>
          </NavigationMenu.Content>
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
