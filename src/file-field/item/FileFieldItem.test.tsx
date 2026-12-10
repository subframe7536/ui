import { render, screen } from '@solidjs/testing-library'
import { For, Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { FileField } from '../index'

function createTestFile(name: string, size: number, type: string): File {
  return new File([new Uint8Array(size)], name, { type })
}

describe('<FileField.Item /> and item subparts', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('lazily creates preview URL only when ItemPreview mounts and revokes it on cleanup', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockImplementation(() => 'blob:mock-image-1')
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})

    const image = createTestFile('avatar.png', 1536, 'image/png')
    const [showPreview, setShowPreview] = createSignal(false)

    const { unmount } = render(() => (
      <FileField.Root defaultValue={[image]}>
        <FileField.ItemList>
          {(files) => (
            <For each={files}>
              {(file) => (
                <FileField.Item file={file}>
                  <Show when={showPreview()}>
                    <FileField.ItemPreview data-testid="preview" />
                  </Show>
                  <FileField.ItemName data-testid="name" />
                  <FileField.ItemSize data-testid="size" />
                </FileField.Item>
              )}
            </For>
          )}
        </FileField.ItemList>
      </FileField.Root>
    ))
    flush()

    // Lazy: not created while ItemPreview is unmounted.
    expect(createObjectURL).not.toHaveBeenCalled()
    expect(screen.getByTestId('name').textContent).toBe('avatar.png')
    expect(screen.getByTestId('size').textContent).toBe('1.5 KB')

    // Mounting ItemPreview triggers lazy creation.
    setShowPreview(true)
    flush()

    expect(createObjectURL).toHaveBeenCalledTimes(1)
    expect(createObjectURL).toHaveBeenCalledWith(image)

    const preview = screen.getByTestId('preview')
    expect(preview.hasAttribute('data-image')).toBe(true)
    const img = preview.querySelector('img') as HTMLImageElement
    expect(img).toBeTruthy()
    expect(img.getAttribute('src')).toBe('blob:mock-image-1')
    expect(img.getAttribute('alt')).toBe('avatar.png')

    // Unmounting revokes the object URL.
    unmount()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-image-1')
  })

  it('renders fallback content in ItemPreview for non-image files', () => {
    const createObjectURL = vi.spyOn(URL, 'createObjectURL')
    const doc = createTestFile('spec.pdf', 1_048_576, 'application/pdf')

    render(() => (
      <FileField.Root defaultValue={[doc]}>
        <FileField.ItemList>
          {(files) => (
            <For each={files}>
              {(file) => (
                <FileField.Item file={file}>
                  <FileField.ItemPreview
                    data-testid="preview"
                    fallback={<span data-testid="fallback">PDF</span>}
                  />
                  <FileField.ItemSize
                    data-testid="custom-size"
                    format={(bytes) => `${bytes} bytes`}
                  />
                </FileField.Item>
              )}
            </For>
          )}
        </FileField.ItemList>
      </FileField.Root>
    ))
    flush()

    expect(createObjectURL).not.toHaveBeenCalled()
    const preview = screen.getByTestId('preview')
    expect(preview.hasAttribute('data-fallback')).toBe(true)
    expect(preview.hasAttribute('data-image')).toBe(false)
    expect(screen.getByTestId('fallback').textContent).toBe('PDF')
    expect(screen.getByTestId('custom-size').textContent).toBe('1048576 bytes')
  })
})
