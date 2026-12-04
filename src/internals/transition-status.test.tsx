import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Dialog } from '../dialog'
import { Select } from '../select'

describe('createTransitionStatus exit animations', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('applies data-ending-style before querying getAnimations and defers unmount until finished', async () => {
    let resolveAnimation!: () => void
    const finished = new Promise<Animation>((resolve) => {
      resolveAnimation = () => resolve({} as Animation)
    })

    const onOpenChangeComplete = vi.fn<(...args: Array<any>) => any>()
    let hadEndingStyleWhenQueried = false
    let rafCallback: FrameRequestCallback | undefined

    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallback = cb
      return 1
    })

    render(() => (
      <Dialog.Root defaultOpen onOpenChangeComplete={onOpenChangeComplete}>
        <Dialog.Portal>
          <Dialog.Popup
            ref={(el) => {
              el.getAnimations = () => {
                hadEndingStyleWhenQueried = el.hasAttribute('data-ending-style')
                return [
                  {
                    finished,
                    effect: { getComputedTiming: () => ({ duration: 150 }) },
                  } as unknown as Animation,
                ]
              }
            }}
          >
            Animated Dialog
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const popup = screen.getByRole('dialog')
    expect(popup.hasAttribute('data-open')).toBe(true)

    fireEvent.click(screen.getByText('Close'))

    // Immediately after closing, dialog stays mounted with data-ending-style applied.
    expect(screen.getByRole('dialog')).toBe(popup)
    expect(popup.hasAttribute('data-ending-style')).toBe(true)
    expect(popup.hasAttribute('data-closed')).toBe(true)
    expect(onOpenChangeComplete).not.toHaveBeenCalled()

    // On the next frame, getAnimations() is queried with data-ending-style already in the DOM.
    expect(rafCallback).toBeDefined()
    rafCallback?.(16)
    expect(hadEndingStyleWhenQueried).toBe(true)
    expect(screen.getByRole('dialog')).toBe(popup)

    // Resolving the animation unmounts the portal and notifies onOpenChangeComplete(false).
    resolveAnimation()
    await Promise.resolve()
    await Promise.resolve()
    flush()

    expect(screen.queryByRole('dialog')).toBeNull()
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  it('cancels pending exit unmount if reopened before the exit animation finishes', async () => {
    let resolveAnimation!: () => void
    const finished = new Promise<Animation>((resolve) => {
      resolveAnimation = () => resolve({} as Animation)
    })

    let rafCallback: FrameRequestCallback | undefined
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallback = cb
      return 1
    })

    const [open, setOpen] = createSignal(true)

    render(() => (
      <Dialog.Root open={open()}>
        <Dialog.Portal>
          <Dialog.Popup
            ref={(el) => {
              el.getAnimations = () => [
                {
                  finished,
                  effect: { getComputedTiming: () => ({ duration: 150 }) },
                } as unknown as Animation,
              ]
            }}
          >
            Reopenable Dialog
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    setOpen(false)
    flush()
    rafCallback?.(16)
    expect(screen.getByRole('dialog').hasAttribute('data-ending-style')).toBe(true)

    // Reopen before exit animation resolves.
    setOpen(true)
    flush()
    resolveAnimation()
    await Promise.resolve()
    await Promise.resolve()
    flush()

    const popup = screen.getByRole('dialog')
    expect(popup.hasAttribute('data-open')).toBe(true)
    expect(popup.hasAttribute('data-ending-style')).toBe(false)
  })

  it('preserves Select.Item highlight during exit animation until popup unmounts', async () => {
    let resolveAnimation!: () => void
    const finished = new Promise<Animation>((resolve) => {
      resolveAnimation = () => resolve({} as Animation)
    })

    let rafCallback: FrameRequestCallback | undefined
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallback = cb
      return 1
    })

    render(() => (
      <Select.Root defaultOpen defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner data-testid="select-positioner">
            <Select.Popup
              ref={(el) => {
                el.getAnimations = () => [
                  {
                    finished,
                    effect: { getComputedTiming: () => ({ duration: 150 }) },
                  } as unknown as Animation,
                ]
              }}
            >
              <Select.List>
                <Select.Item value="a">
                  <Select.ItemText>Alpha</Select.ItemText>
                </Select.Item>
                <Select.Item value="b">
                  <Select.ItemText>Beta</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    ))

    const betaOption = screen.getByRole('option', { name: 'Beta' })
    fireEvent.pointerMove(betaOption)
    expect(betaOption.hasAttribute('data-highlighted')).toBe(true)

    const positioner = screen.getByTestId('select-positioner')

    // Clicking option starts closing transition, keeping positioner visible and highlight active.
    fireEvent.click(betaOption)
    expect(positioner.style.visibility).not.toBe('hidden')
    expect(betaOption.hasAttribute('data-highlighted')).toBe(true)

    // Pointer leave during exit transition should not clear highlight prematurely.
    fireEvent.pointerLeave(betaOption)
    expect(betaOption.hasAttribute('data-highlighted')).toBe(true)

    rafCallback?.(16)
    expect(betaOption.hasAttribute('data-highlighted')).toBe(true)

    // Once exit animation finishes, popup unmounts cleanly.
    resolveAnimation()
    await Promise.resolve()
    await Promise.resolve()
    flush()

    expect(screen.queryByRole('listbox')).toBeNull()
  })
})
