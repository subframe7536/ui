import { fireEvent, render, screen } from '@solidjs/testing-library'
import { For, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { FileField } from '../index'

function createTestFile(name: string, size: number, type: string): File {
  return new File([new Uint8Array(size)], name, { type })
}

function createDragEvent(type: string, files: Array<File>): Event {
  const event = new Event(type, { bubbles: true, cancelable: true })
  const items = files.map((file) => ({
    kind: 'file',
    type: file.type,
    getAsFile: () => file,
  }))
  Object.defineProperty(event, 'dataTransfer', {
    value: {
      files,
      items,
      types: ['Files'],
      dropEffect: 'none',
    },
  })
  return event
}

describe('<FileField.Dropzone />', () => {
  it('handles nested dragenter/dragleave without flicker and drops files', () => {
    const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
    const file = createTestFile('banner.png', 1024, 'image/png')

    render(() => (
      <FileField.Root accept="image/*" onValueChange={onValueChange}>
        <FileField.Dropzone data-testid="dropzone">
          <span data-testid="child">Drop image here</span>
        </FileField.Dropzone>
        <FileField.HiddenInput />
      </FileField.Root>
    ))
    flush()

    const dropzone = screen.getByTestId('dropzone')
    const child = screen.getByTestId('child')

    expect(dropzone.hasAttribute('data-empty')).toBe(true)
    expect(dropzone.hasAttribute('data-dragging')).toBe(false)

    // Enter dropzone -> depth 1
    fireEvent(dropzone, createDragEvent('dragenter', [file]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(true)
    expect(dropzone.hasAttribute('data-drag-valid')).toBe(true)
    expect(dropzone.hasAttribute('data-drag-invalid')).toBe(false)

    // Enter child -> depth 2
    fireEvent(child, createDragEvent('dragenter', [file]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(true)

    // Leave child -> depth 1 (still dragging, no flicker)
    fireEvent(child, createDragEvent('dragleave', [file]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(true)

    // Drop -> resets dragging and adds file
    fireEvent(dropzone, createDragEvent('drop', [file]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(false)
    expect(dropzone.hasAttribute('data-drag-valid')).toBe(false)
    expect(dropzone.hasAttribute('data-empty')).toBe(false)
    expect(onValueChange).toHaveBeenCalledWith([file], expect.objectContaining({ reason: 'drop' }))
  })

  it('sets data-drag-invalid when dragged item MIME type does not match accept', () => {
    const pdf = createTestFile('doc.pdf', 500, 'application/pdf')

    render(() => (
      <FileField.Root accept="image/*">
        <FileField.Dropzone data-testid="dropzone">Drop images</FileField.Dropzone>
      </FileField.Root>
    ))
    flush()

    const dropzone = screen.getByTestId('dropzone')
    fireEvent(dropzone, createDragEvent('dragenter', [pdf]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(true)
    expect(dropzone.hasAttribute('data-drag-invalid')).toBe(true)
    expect(dropzone.hasAttribute('data-drag-valid')).toBe(false)

    fireEvent(dropzone, createDragEvent('dragleave', [pdf]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(false)
    expect(dropzone.hasAttribute('data-drag-invalid')).toBe(false)
  })

  it('opens the file picker on click unless noClick is set', () => {
    const first = render(() => (
      <FileField.Root>
        <FileField.Dropzone data-testid="dz">Click me</FileField.Dropzone>
        <FileField.HiddenInput data-testid="input" />
      </FileField.Root>
    ))
    flush()

    const input = screen.getByTestId('input') as HTMLInputElement
    const clickSpy = vi.spyOn(input, 'click')
    fireEvent.click(screen.getByTestId('dz'))
    expect(clickSpy).toHaveBeenCalledTimes(1)
    first.unmount()

    render(() => (
      <FileField.Root>
        <FileField.Dropzone noClick data-testid="dz-noclick">
          Drop only
        </FileField.Dropzone>
        <FileField.HiddenInput data-testid="input-2" />
      </FileField.Root>
    ))
    flush()

    const input2 = screen.getByTestId('input-2') as HTMLInputElement
    const clickSpy2 = vi.spyOn(input2, 'click')
    fireEvent.click(screen.getByTestId('dz-noclick'))
    expect(clickSpy2).not.toHaveBeenCalled()
  })

  it('ignores drag events when noDrag is true', () => {
    const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
    const file = createTestFile('a.png', 100, 'image/png')

    render(() => (
      <FileField.Root onValueChange={onValueChange}>
        <FileField.Dropzone noDrag data-testid="dropzone">
          No drag
        </FileField.Dropzone>
      </FileField.Root>
    ))
    flush()

    const dropzone = screen.getByTestId('dropzone')
    fireEvent(dropzone, createDragEvent('dragenter', [file]))
    expect(dropzone.hasAttribute('data-dragging')).toBe(false)
    fireEvent(dropzone, createDragEvent('drop', [file]))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports pasting files when allowPaste is true', () => {
    const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
    const file = createTestFile('clip.png', 256, 'image/png')

    render(() => (
      <FileField.Root onValueChange={onValueChange}>
        <FileField.Dropzone allowPaste data-testid="dropzone">
          Paste here
        </FileField.Dropzone>
        <FileField.ItemList>
          {(files) => (
            <For each={files}>
              {(f) => (
                <FileField.Item file={f}>
                  <FileField.ItemName />
                </FileField.Item>
              )}
            </For>
          )}
        </FileField.ItemList>
      </FileField.Root>
    ))
    flush()

    const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
    Object.defineProperty(pasteEvent, 'clipboardData', {
      value: { files: [file] },
    })

    fireEvent(screen.getByTestId('dropzone'), pasteEvent)
    expect(onValueChange).toHaveBeenCalledWith([file], expect.objectContaining({ reason: 'paste' }))
    expect(screen.getByText('clip.png')).toBeTruthy()
  })
})
