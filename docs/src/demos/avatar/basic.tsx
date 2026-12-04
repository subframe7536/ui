import { Avatar } from '@subf/ui/avatar'

export function AvatarBasicDemo() {
  return (
    <div class="flex items-center gap-4">
      <Avatar.Root class="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-zinc-200 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
        <Avatar.Image
          src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
          alt="User avatar"
          class="h-full w-full object-cover"
        />
        <Avatar.Fallback>LT</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root class="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-zinc-200 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar.Root>
    </div>
  )
}
