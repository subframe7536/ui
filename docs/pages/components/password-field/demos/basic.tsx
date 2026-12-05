import { PasswordField } from '@subf/ui/password-field'
import { createSignal } from 'solid-js'

export function PasswordFieldBasicDemo() {
  const [revealed, setRevealed] = createSignal(false)

  return (
    <div class="flex w-full max-w-xs flex-col gap-2">
      <PasswordField.Root revealed={revealed()} onRevealedChange={(next) => setRevealed(next)}>
        <PasswordField.Group class="flex items-center rounded-md border border-zinc-300 dark:border-zinc-700">
          <PasswordField.Input
            placeholder="Enter password..."
            class="h-9 flex-1 bg-transparent px-3 text-sm focus:outline-none"
          />
          <PasswordField.Toggle
            aria-label="Show password"
            class="px-3 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <PasswordField.ToggleIndicator match="off">Show</PasswordField.ToggleIndicator>
            <PasswordField.ToggleIndicator match="on">Hide</PasswordField.ToggleIndicator>
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
      <p class="text-xs text-zinc-500 dark:text-zinc-400">
        Visibility: {revealed() ? 'Revealed' : 'Hidden'}
      </p>
    </div>
  )
}
