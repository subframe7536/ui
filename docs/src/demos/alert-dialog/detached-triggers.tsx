import { AlertDialog } from '@subf/ui/alert-dialog'

const deleteHandle = AlertDialog.createHandle<{ item: string }>()

export function AlertDialogDetachedTriggersDemo() {
  return (
    <div class="flex flex-wrap gap-2">
      <AlertDialog.Trigger
        handle={deleteHandle}
        payload={{ item: 'Draft invoice #104' }}
        class="inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:bg-neutral-900"
      >
        Discard draft
      </AlertDialog.Trigger>
      <AlertDialog.Trigger
        handle={deleteHandle}
        payload={{ item: 'API key prod-9f2a' }}
        class="inline-flex h-9 items-center rounded-lg border border-red-300 bg-white px-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-neutral-950 dark:text-red-400"
      >
        Revoke API key
      </AlertDialog.Trigger>

      <AlertDialog.Root handle={deleteHandle}>
        {({ payload }) => (
          <AlertDialog.Portal>
            <AlertDialog.Backdrop class="fixed inset-0 z-50 bg-black/40" />
            <AlertDialog.Popup class="fixed top-1/2 left-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
              <AlertDialog.Title class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                Confirm removal
              </AlertDialog.Title>
              <AlertDialog.Description class="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                Are you sure you want to remove <strong>{payload?.item}</strong>?
              </AlertDialog.Description>
              <div class="mt-5 flex justify-end gap-2">
                <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-200">
                  Cancel
                </AlertDialog.Close>
                <AlertDialog.Close class="inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-sm font-medium text-white">
                  Confirm
                </AlertDialog.Close>
              </div>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        )}
      </AlertDialog.Root>
    </div>
  )
}
