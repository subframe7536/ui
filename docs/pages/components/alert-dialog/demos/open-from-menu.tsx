import { AlertDialog } from '@subf/ui/alert-dialog'
import { Menu } from '@subf/ui/menu'
import { createSignal } from 'solid-js'

export function AlertDialogOpenFromMenuDemo() {
  const [dialogOpen, setDialogOpen] = createSignal(false)

  return (
    <>
      <Menu.Root>
        <Menu.Trigger class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900">
          Actions
          <span class="i-lucide:chevron-down size-4" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} class="z-50 outline-none">
            <Menu.Popup class="min-w-40 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg outline-none dark:border-neutral-800 dark:bg-neutral-950">
              <Menu.Item class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-neutral-800 outline-none data-[highlighted]:(bg-neutral-900 text-white) dark:text-neutral-200 dark:data-[highlighted]:(bg-neutral-100 text-neutral-900)">
                Duplicate
              </Menu.Item>
              <Menu.Separator class="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />
              <Menu.Item
                onClick={() => setDialogOpen(true)}
                class="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-red-600 outline-none data-[highlighted]:(bg-red-600 text-white) dark:text-red-400"
              >
                Delete project...
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <AlertDialog.Root open={dialogOpen()} onOpenChange={(next) => setDialogOpen(next)}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop class="fixed inset-0 z-50 bg-black/40 transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <AlertDialog.Popup class="fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
            <AlertDialog.Title class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Delete project?
            </AlertDialog.Title>
            <AlertDialog.Description class="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              This action permanently deletes the project and cannot be undone.
            </AlertDialog.Description>
            <div class="mt-5 flex justify-end gap-2">
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700">
                Delete
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  )
}
