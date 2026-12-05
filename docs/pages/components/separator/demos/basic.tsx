import { Separator } from '@subf/ui/separator'

export function SeparatorBasicDemo() {
  return (
    <div class="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
      <a href="#overview" class="hover:underline">
        Overview
      </a>
      <Separator orientation="vertical" class="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
      <a href="#api" class="hover:underline">
        API
      </a>
      <Separator orientation="vertical" class="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
      <a href="#examples" class="hover:underline">
        Examples
      </a>
    </div>
  )
}
