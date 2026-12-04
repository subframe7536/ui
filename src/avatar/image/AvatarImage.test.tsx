import { fireEvent, render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Avatar, AvatarImageDataAttributes } from '../index'
import type { ImageLoadingStatus } from '../index'

interface MockImage {
  complete: boolean
  naturalWidth: number
  onload: (() => void) | null
  onerror: (() => void) | null
  referrerPolicy: string
  crossOrigin: string | null
  sizes: string
  src: string
  srcset: string
}

function mockImageLoading({ completeOnSet = false, naturalWidth = 100 } = {}) {
  const OriginalImage = window.Image
  const images: Array<MockImage> = []

  window.Image = function MockImage() {
    let srcValue = ''
    let srcSetValue = ''
    const obj: MockImage = {
      complete: false,
      naturalWidth: 0,
      onload: null,
      onerror: null,
      referrerPolicy: '',
      crossOrigin: null,
      sizes: '',
      get src() {
        return srcValue
      },
      set src(value: string) {
        srcValue = value
        if (completeOnSet) {
          obj.complete = true
          obj.naturalWidth = naturalWidth
        }
      },
      get srcset() {
        return srcSetValue
      },
      set srcset(value: string) {
        srcSetValue = value
        if (completeOnSet) {
          obj.complete = true
          obj.naturalWidth = naturalWidth
        }
      },
    }
    images.push(obj)
    return obj
  } as unknown as typeof window.Image

  return {
    images,
    restore() {
      window.Image = OriginalImage
    },
  }
}

describe('avatar.Image', () => {
  let restoreImage: () => void

  function installImageMock(options?: Parameters<typeof mockImageLoading>[0]) {
    restoreImage()
    const imageMock = mockImageLoading(options)
    restoreImage = imageMock.restore
    return imageMock
  }

  beforeEach(() => {
    restoreImage = mockImageLoading({ completeOnSet: true }).restore
  })

  afterEach(() => {
    restoreImage()
  })

  it('throws when rendered outside Avatar.Root', () => {
    expect(() => render(() => <Avatar.Image src="avatar.png" />)).toThrow(
      /useAvatarRootContext must be used within <AvatarRootProvider \/>/,
    )
  })

  it('renders an img element, forwards ref, class/style functions, and render prop', () => {
    let imgEl: HTMLImageElement | undefined
    let observedStatus: ImageLoadingStatus | undefined

    render(() => (
      <Avatar.Root>
        <Avatar.Image
          ref={(el) => {
            imgEl = el
          }}
          data-testid="image"
          src="avatar.png"
          alt="Jane Doe"
          class={(state) => ['avatar-img', { 'is-loaded': state.imageLoadingStatus === 'loaded' }]}
          style={(state) => ({ opacity: state.imageLoadingStatus === 'loaded' ? '1' : '0' })}
          render={(props, state) => {
            observedStatus = state.imageLoadingStatus
            return <img {...props} />
          }}
        />
      </Avatar.Root>
    ))

    const image = screen.getByTestId('image')
    expect(image.tagName).toBe('IMG')
    expect(imgEl).toBe(image)
    expect(observedStatus).toBe('loaded')
    expect(image.classList.contains('avatar-img')).toBe(true)
    expect(image.classList.contains('is-loaded')).toBe(true)
    expect(image.style.opacity).toBe('1')
  })

  it('passes native image props and responsive image props to the probe', () => {
    const imageMock = installImageMock()

    render(() => (
      <Avatar.Root>
        <Avatar.Image sizes="48px" src="fallback.png" srcset="avatar.png 1x, avatar@2x.png 2x" />
      </Avatar.Root>
    ))

    const probe = imageMock.images[0]
    expect(probe?.sizes).toBe('48px')
    expect(probe?.srcset).toBe('avatar.png 1x, avatar@2x.png 2x')
    expect(probe?.src).toBe('fallback.png')
  })

  it('shows the image immediately for a cached src and hides fallback', () => {
    render(() => (
      <Avatar.Root>
        <Avatar.Image src="https://example.com/cached-avatar.png" alt="Jane Doe" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar.Root>
    ))

    expect(screen.getByRole('img').getAttribute('src')).toBe(
      'https://example.com/cached-avatar.png',
    )
    expect(screen.queryByText('JD')).toBeNull()
  })

  it('is safe when window.Image is unavailable', () => {
    const OriginalImage = window.Image
    restoreImage()
    // @ts-expect-error simulating SSR environment without Image constructor
    window.Image = undefined
    restoreImage = () => {
      window.Image = OriginalImage
    }

    expect(() =>
      render(() => (
        <Avatar.Root>
          <Avatar.Image src="avatar.png" />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar.Root>
      )),
    ).not.toThrow()

    expect(screen.getByText('JD')).not.toBeNull()
  })

  describe('prop: onLoadingStatusChange', () => {
    it('fires loading -> loaded and loading -> error', () => {
      const imageMock = installImageMock()
      const onLoadingStatusChange = vi.fn<(...args: Array<any>) => any>()
      const [src, setSrc] = createSignal('avatar-1.png')

      render(() => (
        <Avatar.Root>
          <Avatar.Image src={src()} onLoadingStatusChange={onLoadingStatusChange} />
        </Avatar.Root>
      ))

      expect(onLoadingStatusChange).toHaveBeenCalledWith('loading')
      imageMock.images.at(-1)?.onload?.()
      flush()
      expect(onLoadingStatusChange.mock.calls.map(([s]) => s)).toEqual(['loading', 'loaded'])

      setSrc('avatar-2.png')
      flush()
      imageMock.images.at(-1)?.onerror?.()
      flush()
      expect(onLoadingStatusChange.mock.calls.map(([s]) => s)).toEqual([
        'loading',
        'loaded',
        'loading',
        'error',
      ])
    })

    it('fires error when neither src nor srcset is provided', () => {
      installImageMock()
      const onLoadingStatusChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Avatar.Root>
          <Avatar.Image onLoadingStatusChange={onLoadingStatusChange} />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar.Root>
      ))

      expect(onLoadingStatusChange.mock.calls.map(([s]) => s)).toEqual(['error'])
      expect(screen.getByText('JD')).not.toBeNull()
    })
  })

  describe('prop: keepMounted', () => {
    it('mounts in place without preloading and reflects data-loading / data-error / aria-hidden', () => {
      const imageMock = installImageMock()

      render(() => (
        <Avatar.Root>
          <Avatar.Image data-testid="img" src="lazy.png" alt="Lazy" keepMounted />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar.Root>
      ))

      expect(imageMock.images.length).toBe(0)
      const img = screen.getByTestId('img')
      expect(img.hasAttribute(AvatarImageDataAttributes.loading)).toBe(true)
      expect(img.getAttribute('aria-hidden')).toBe('true')
      expect(screen.getByText('JD')).not.toBeNull()

      fireEvent.load(img)
      expect(img.hasAttribute(AvatarImageDataAttributes.loading)).toBe(false)
      expect(img.getAttribute('aria-hidden')).toBeNull()
      expect(screen.queryByText('JD')).toBeNull()

      fireEvent.error(img)
      expect(img.hasAttribute(AvatarImageDataAttributes.error)).toBe(true)
      expect(img.getAttribute('aria-hidden')).toBe('true')
      expect(screen.getByText('JD')).not.toBeNull()
    })
  })
})
