import { render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Avatar } from '../index'

describe('avatar.Fallback', () => {
  const OriginalImage = window.Image

  afterEach(() => {
    window.Image = OriginalImage
    vi.useRealTimers()
  })

  it('throws when rendered outside Avatar.Root', () => {
    expect(() => render(() => <Avatar.Fallback>JD</Avatar.Fallback>)).toThrow(
      /useAvatarRootContext must be used within <AvatarRootProvider \/>/,
    )
  })

  it('renders immediately by default when no image is loaded', () => {
    render(() => (
      <Avatar.Root>
        <Avatar.Fallback data-testid="fallback">JD</Avatar.Fallback>
      </Avatar.Root>
    ))

    const fallback = screen.getByTestId('fallback')
    expect(fallback.tagName).toBe('SPAN')
    expect(fallback.textContent).toBe('JD')
  })

  it('waits for delay milliseconds before rendering when delay > 0', () => {
    vi.useFakeTimers()

    render(() => (
      <Avatar.Root>
        <Avatar.Fallback delay={300}>JD</Avatar.Fallback>
      </Avatar.Root>
    ))

    expect(screen.queryByText('JD')).toBeNull()

    vi.advanceTimersByTime(299)
    flush()
    expect(screen.queryByText('JD')).toBeNull()

    vi.advanceTimersByTime(1)
    flush()
    expect(screen.getByText('JD')).not.toBeNull()
  })

  it('hides once Avatar.Image finishes loading', () => {
    let activeImage: { onload: (() => void) | null } | undefined
    window.Image = function MockImage() {
      const img = {
        complete: false,
        naturalWidth: 0,
        onload: null as (() => void) | null,
        onerror: null as (() => void) | null,
        referrerPolicy: '',
        crossOrigin: null as string | null,
        sizes: '',
        src: '',
        srcset: '',
      }
      activeImage = img
      return img
    } as unknown as typeof window.Image

    render(() => (
      <Avatar.Root>
        <Avatar.Image src="avatar.png" alt="Jane" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar.Root>
    ))

    expect(screen.getByText('JD')).not.toBeNull()

    activeImage?.onload?.()
    flush()
    expect(screen.queryByText('JD')).toBeNull()
  })
})
