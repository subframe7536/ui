import { Button } from '@subf/ui/button'
import { createSignal, onCleanup } from 'solid-js'

export function ButtonLoadingDemo() {
  const [loading, setLoading] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  onCleanup(() => {
    if (timer) {
      clearTimeout(timer)
    }
  })

  function handleClick() {
    setLoading(true)
    timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
  }

  return (
    <Button
      disabled={loading()}
      focusableWhenDisabled
      aria-labelledby="loading-button-label"
      onClick={handleClick}
      class="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 data-[disabled]:opacity-60 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
    >
      <span id="loading-button-label">{loading() ? 'Submitting...' : 'Submit'}</span>
    </Button>
  )
}
