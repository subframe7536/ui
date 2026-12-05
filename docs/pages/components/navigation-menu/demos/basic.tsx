import type { JSX } from '@solidjs/web'
import { NavigationMenu } from '@subf/ui/navigation-menu'

export function BasicNavigationMenuDemo(): JSX.Element {
  return (
    <NavigationMenu.Root class="relative z-10 flex w-max items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shadow-[var(--shadow-sm)]">
      <NavigationMenu.List class="flex list-none items-center gap-1 p-0 m-0">
        <NavigationMenu.Item value="overview">
          <NavigationMenu.Trigger class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
            Overview
            <NavigationMenu.Icon class="text-[10px] transition-transform duration-150 data-[popup-open]:rotate-180">
              ▾
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content class="w-[360px] p-3">
            <ul class="grid list-none grid-cols-1 gap-1.5 p-0 m-0">
              <li>
                <NavigationMenu.Link
                  href="#quick-start"
                  closeOnClick
                  class="block rounded-md p-2.5 no-underline transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
                >
                  <div class="text-sm font-medium text-[var(--fg)]">Quick Start</div>
                  <p class="mt-0.5 text-xs text-[var(--fg-muted)] m-0">
                    Install and build your first accessible SolidJS 2.0 component.
                  </p>
                </NavigationMenu.Link>
              </li>
              <li>
                <NavigationMenu.Link
                  href="#accessibility"
                  closeOnClick
                  class="block rounded-md p-2.5 no-underline transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
                >
                  <div class="text-sm font-medium text-[var(--fg)]">Accessibility</div>
                  <p class="mt-0.5 text-xs text-[var(--fg-muted)] m-0">
                    Keyboard navigation, focus guards, and ARIA contracts out of the box.
                  </p>
                </NavigationMenu.Link>
              </li>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="handbook">
          <NavigationMenu.Trigger class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-hover)] data-[popup-open]:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)">
            Handbook
            <NavigationMenu.Icon class="text-[10px] transition-transform duration-150 data-[popup-open]:rotate-180">
              ▾
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content class="w-[360px] p-3">
            <ul class="grid list-none grid-cols-1 gap-1.5 p-0 m-0">
              <li>
                <NavigationMenu.Link
                  href="#styling"
                  closeOnClick
                  class="block rounded-md p-2.5 no-underline transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
                >
                  <div class="text-sm font-medium text-[var(--fg)]">Styling</div>
                  <p class="mt-0.5 text-xs text-[var(--fg-muted)] m-0">
                    Style components with CSS variables, data attributes, or utility classes.
                  </p>
                </NavigationMenu.Link>
              </li>
              <li>
                <NavigationMenu.Link
                  href="#composition"
                  closeOnClick
                  class="block rounded-md p-2.5 no-underline transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
                >
                  <div class="text-sm font-medium text-[var(--fg)]">Composition</div>
                  <p class="mt-0.5 text-xs text-[var(--fg-muted)] m-0">
                    Customize rendered elements with the render prop and ref forwarding.
                  </p>
                </NavigationMenu.Link>
              </li>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link
            href="#github"
            class="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-[var(--fg)] no-underline transition-colors hover:bg-[var(--bg-hover)] focus-visible:(outline-2 outline-[var(--ring)] outline-offset-2)"
          >
            GitHub
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={10} class="z-50 outline-none">
          <NavigationMenu.Popup class="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-[var(--shadow-md)] transition-all duration-150 origin-[var(--transform-origin)] data-[starting-style]:(scale-95 opacity-0) data-[ending-style]:(scale-95 opacity-0)">
            <NavigationMenu.Arrow class="size-2 rotate-45 border-[var(--border)] bg-[var(--bg-elevated)] data-[side=bottom]:(-top-1 border-l border-t) data-[side=top]:(-bottom-1 border-r border-b)" />
            <NavigationMenu.Viewport class="relative overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}
