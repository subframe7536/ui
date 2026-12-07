import { createContextProvider } from '../../internals/create-context-provider'

export interface DrawerVirtualKeyboardContextValue {
  onTouchStart: (event: TouchEvent) => void
  // Driven by the viewport's native `touchmove` listener so it still fires when the
  // swipe gesture claims the event with `stopPropagation()`.
  onTouchMove: (event: TouchEvent) => void
  onTouchEnd: (event: TouchEvent) => void
  onTouchCancel: () => void
}

const [DrawerVirtualKeyboardContextProvider, useRawDrawerVirtualKeyboardContext] =
  createContextProvider<DrawerVirtualKeyboardContextValue>('DrawerVirtualKeyboard')

export { DrawerVirtualKeyboardContextProvider }

export function useDrawerVirtualKeyboardContext(): DrawerVirtualKeyboardContextValue | undefined {
  return useRawDrawerVirtualKeyboardContext(true)
}
