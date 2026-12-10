import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, Show, createSignal, flush } from 'solid-js'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { FileField } from '../index'
import { formatFileSize } from '../utils/validate'

function createTestFile(name: string, size: number, type: string): File {
  const file = new File(['x'], name, { type })
  if (size !== 1) {
    Object.defineProperty(file, 'size', { value: size })
  }
  return file
}

describe('<FileField.Item /> and item subparts', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('itemPreview object URL lifecycle', () => {
    it('lazily creates preview URL only when ItemPreview mounts, reuses it, and revokes on unmount', () => {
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

    it('revokes object URL when item is deleted via ItemDelete or Clear', () => {
      let counter = 0
      vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
        counter += 1
        return `blob:mock-image-${counter}`
      })
      const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})

      const img1 = createTestFile('first.png', 100, 'image/png')
      const img2 = createTestFile('second.png', 200, 'image/png')

      render(() => (
        <FileField.Root multiple defaultValue={[img1, img2]}>
          <FileField.Clear>Clear</FileField.Clear>
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(file) => (
                  <FileField.Item file={file}>
                    <FileField.ItemPreview />
                    <FileField.ItemDelete aria-label={`Delete ${file.name}`}>
                      x
                    </FileField.ItemDelete>
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      fireEvent.click(screen.getByRole('button', { name: 'Delete first.png' }))
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-image-1')

      fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-image-2')
    })

    it('revokes previous object URL when the file prop on Item changes', () => {
      let counter = 0
      vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
        counter += 1
        return `blob:swap-${counter}`
      })
      const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})

      const imgA = createTestFile('a.png', 100, 'image/png')
      const imgB = createTestFile('b.png', 200, 'image/png')
      const doc = createTestFile('c.pdf', 300, 'application/pdf')
      const [currentFile, setCurrentFile] = createSignal<File>(imgA)

      render(() => (
        <FileField.Root>
          <FileField.ItemList>
            <FileField.Item file={currentFile()}>
              <FileField.ItemPreview
                data-testid="preview"
                alt="Custom alt"
                fallback={<span data-testid="fb">No preview</span>}
              />
            </FileField.Item>
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const img = screen.getByTestId('preview').querySelector('img') as HTMLImageElement
      expect(img.getAttribute('src')).toBe('blob:swap-1')
      expect(img.getAttribute('alt')).toBe('Custom alt')

      // Swap to another image -> revokes first URL and creates second
      setCurrentFile(imgB)
      flush()
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:swap-1')
      expect(
        (screen.getByTestId('preview').querySelector('img') as HTMLImageElement).getAttribute(
          'src',
        ),
      ).toBe('blob:swap-2')

      // Swap to non-image -> revokes second URL and renders fallback
      setCurrentFile(doc)
      flush()
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:swap-2')
      expect(screen.getByTestId('fb').textContent).toBe('No preview')
      expect(screen.getByTestId('preview').hasAttribute('data-fallback')).toBe(true)
    })

    it('renders fallback or children in ItemPreview for non-image files without creating object URLs', () => {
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
                      data-testid="preview-fallback"
                      fallback={<span data-testid="fallback">PDF</span>}
                    />
                    <FileField.ItemPreview data-testid="preview-children">
                      <span data-testid="child-fallback">Icon</span>
                    </FileField.ItemPreview>
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      expect(createObjectURL).not.toHaveBeenCalled()
      expect(screen.getByTestId('preview-fallback').hasAttribute('data-fallback')).toBe(true)
      expect(screen.getByTestId('preview-fallback').hasAttribute('data-image')).toBe(false)
      expect(screen.getByTestId('fallback').textContent).toBe('PDF')
      expect(screen.getByTestId('child-fallback').textContent).toBe('Icon')
    })
  })

  describe('itemSize formatting, units, and precision', () => {
    it('formats bytes across B, KB, MB, GB, TB, and edge values', () => {
      expect(formatFileSize(0)).toBe('0 B')
      expect(formatFileSize(-100)).toBe('0 B')
      expect(formatFileSize(Number.NaN)).toBe('0 B')
      expect(formatFileSize(Number.POSITIVE_INFINITY)).toBe('0 B')
      expect(formatFileSize(512)).toBe('512 B')
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1536)).toBe('1.5 KB')
      expect(formatFileSize(1024 ** 2)).toBe('1 MB')
      expect(formatFileSize(Math.round(1.25 * 1024 ** 2))).toBe('1.25 MB')
      expect(formatFileSize(Math.round(1.5 * 1024 ** 3))).toBe('1.5 GB')
      expect(formatFileSize(2 * 1024 ** 4)).toBe('2 TB')
      expect(formatFileSize(1024 ** 5)).toBe('1024 TB')
    })

    it('supports precision prop, custom format prop, and custom children on ItemSize', () => {
      const file = createTestFile('video.mp4', Math.ceil(1.2346 * 1024 ** 2), 'video/mp4')

      render(() => (
        <FileField.Root defaultValue={[file]}>
          <FileField.ItemList>
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item file={f}>
                    <FileField.ItemSize data-testid="default" />
                    <FileField.ItemSize data-testid="p0" precision={0} />
                    <FileField.ItemSize data-testid="p3" precision={3} />
                    <FileField.ItemSize
                      data-testid="custom-format"
                      precision={0}
                      format={(bytes) => `${bytes} bytes`}
                    />
                    <FileField.ItemSize data-testid="custom-children">Custom</FileField.ItemSize>
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      expect(screen.getByTestId('default').textContent).toBe('1.23 MB')
      expect(screen.getByTestId('p0').textContent).toBe('1 MB')
      expect(screen.getByTestId('p3').textContent).toBe('1.235 MB')
      expect(screen.getByTestId('custom-format').textContent).toBe(`${file.size} bytes`)
      expect(screen.getByTestId('custom-children').textContent).toBe('Custom')
    })
  })

  describe('itemList, Item, ItemName, and context boundaries', () => {
    it('exposes item index, isImage, and ItemList count/empty state and supports custom ItemName children', () => {
      const img = createTestFile('pic.png', 100, 'image/png')
      const doc = createTestFile('doc.txt', 50, 'text/plain')

      render(() => (
        <FileField.Root multiple defaultValue={[img, doc]}>
          <FileField.ItemList
            data-testid="list"
            class={(state) => `count-${state.count} empty-${state.empty}`}
          >
            {(files) => (
              <For each={files}>
                {(f) => (
                  <FileField.Item
                    file={f}
                    data-testid={`item-${f.name}`}
                    class={(state) => `idx-${state.index} img-${state.isImage}`}
                  >
                    <FileField.ItemName data-testid={`name-${f.name}`} />
                  </FileField.Item>
                )}
              </For>
            )}
          </FileField.ItemList>
          <FileField.ItemList data-testid="static-list">
            <FileField.Item file={doc} index={9} data-testid="explicit-index">
              <FileField.ItemName data-testid="custom-name">Custom label</FileField.ItemName>
            </FileField.Item>
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      expect(screen.getByTestId('list').className).toContain('count-2 empty-false')
      expect(screen.getByTestId('list').hasAttribute('data-empty')).toBe(false)
      expect(screen.getByTestId('item-pic.png').className).toContain('idx-0 img-true')
      expect(screen.getByTestId('item-doc.txt').className).toContain('idx-1 img-false')
      expect(screen.getByTestId('custom-name').textContent).toBe('Custom label')
    })

    it('throws when item subparts are rendered outside FileField.Item', () => {
      expect(() => {
        render(() => (
          <FileField.Root>
            <FileField.ItemName />
          </FileField.Root>
        ))
      }).toThrow('FileFieldItemContext is missing')
    })
  })
})
