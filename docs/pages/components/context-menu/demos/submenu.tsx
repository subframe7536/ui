import { ContextMenu } from '@subf/ui/context-menu'
import { createSignal } from 'solid-js'

export function ContextMenuSubmenuDemo() {
  const [lastAction, setLastAction] = createSignal('Right-click inside the area')

  return (
    <div class="flex flex-col items-center gap-2">
      <ContextMenu.Root>
        <ContextMenu.Trigger class="flex h-36 w-72 select-none items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 text-sm text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
          Right-click here
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner class="z-50 outline-none">
            <ContextMenu.Popup class="min-w-44 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
              <ContextMenu.Item
                onClick={() => setLastAction('Added to Library')}
                class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)"
              >
                Add to Library
              </ContextMenu.Item>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger class="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)">
                  <span>Add to Playlist</span>
                  <span class="i-lucide:chevron-right size-3.5" />
                </ContextMenu.SubmenuTrigger>
                <ContextMenu.Portal>
                  <ContextMenu.Positioner
                    alignOffset={-4}
                    sideOffset={-4}
                    class="z-50 outline-none"
                  >
                    <ContextMenu.Popup class="min-w-40 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
                      <ContextMenu.Item
                        onClick={() => setLastAction('Added to Get Up!')}
                        class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)"
                      >
                        Get Up!
                      </ContextMenu.Item>
                      <ContextMenu.Item
                        onClick={() => setLastAction('Added to Favorites')}
                        class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)"
                      >
                        Favorites
                      </ContextMenu.Item>
                    </ContextMenu.Popup>
                  </ContextMenu.Positioner>
                </ContextMenu.Portal>
              </ContextMenu.SubmenuRoot>
              <ContextMenu.Separator class="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />
              <ContextMenu.Item
                onClick={() => setLastAction('Copied link')}
                class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)"
              >
                Copy Link
              </ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
      <span class="text-xs text-neutral-500">{lastAction()}</span>
    </div>
  )
}
