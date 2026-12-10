import { fireEvent, render, screen } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Field } from '../../field'
import { FileField } from '../index'

function createTestFile(name: string, size: number, type: string): File {
  return new File([new Uint8Array(size)], name, { type })
}

function createDragEvent(
  type: string,
  files: Array<File>,
  options?: {
    types?: Array<string>
    items?: Array<{
      kind: string
      type: string
      getAsFile?: () => File | null
      webkitGetAsEntry?: () => unknown
    }>
  },
): Event & { dataTransfer: { dropEffect: string } } {
  const event = new Event(type, { bubbles: true, cancelable: true })
  const items =
    options?.items ??
    files.map((file) => ({
      kind: 'file',
      type: file.type,
      getAsFile: () => file,
    }))
  const dataTransfer = {
    files,
    items,
    types: options?.types ?? ['Files'],
    dropEffect: 'none',
  }
  Object.defineProperty(event, 'dataTransfer', {
    value: dataTransfer,
  })
  return event as Event & { dataTransfer: { dropEffect: string } }
}

describe('<FileField.Dropzone />', () => {
  describe('drag and drop', () => {
    it('handles nested dragenter/dragleave without flicker and drops files', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const file = createTestFile('banner.png', 1024, 'image/png')

      render(() => (
        <FileField.Root accept="image/*" data-testid="root" onValueChange={onValueChange}>
          <FileField.Dropzone data-testid="dropzone">
            <span data-testid="child">Drop image here</span>
          </FileField.Dropzone>
          <FileField.HiddenInput />
        </FileField.Root>
      ))
      flush()

      const root = screen.getByTestId('root')
      const dropzone = screen.getByTestId('dropzone')
      const child = screen.getByTestId('child')

      expect(dropzone.hasAttribute('data-empty')).toBe(true)
      expect(dropzone.hasAttribute('data-dragging')).toBe(false)

      // Enter dropzone -> depth 1
      fireEvent(dropzone, createDragEvent('dragenter', [file]))
      expect(dropzone.hasAttribute('data-dragging')).toBe(true)
      expect(root.hasAttribute('data-dragging')).toBe(true)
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
      expect(root.hasAttribute('data-dragging')).toBe(false)
      expect(dropzone.hasAttribute('data-drag-valid')).toBe(false)
      expect(dropzone.hasAttribute('data-empty')).toBe(false)
      expect(onValueChange).toHaveBeenCalledWith(
        [file],
        expect.objectContaining({ reason: 'drop' }),
      )
    })

    it('sets dropEffect to copy for valid drags and none for invalid drags on dragover', () => {
      const png = createTestFile('photo.png', 500, 'image/png')
      const pdf = createTestFile('doc.pdf', 500, 'application/pdf')

      render(() => (
        <FileField.Root accept="image/*">
          <FileField.Dropzone data-testid="dropzone">Drop images</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const dropzone = screen.getByTestId('dropzone')

      // Direct dragover without prior dragenter
      const validDragOver = createDragEvent('dragover', [png])
      fireEvent(dropzone, validDragOver)
      expect(dropzone.hasAttribute('data-dragging')).toBe(true)
      expect(dropzone.hasAttribute('data-drag-valid')).toBe(true)
      expect(validDragOver.dataTransfer.dropEffect).toBe('copy')

      fireEvent(dropzone, createDragEvent('dragleave', [png]))
      expect(dropzone.hasAttribute('data-dragging')).toBe(false)

      const invalidDragOver = createDragEvent('dragover', [pdf])
      fireEvent(dropzone, invalidDragOver)
      expect(dropzone.hasAttribute('data-dragging')).toBe(true)
      expect(dropzone.hasAttribute('data-drag-invalid')).toBe(true)
      expect(invalidDragOver.dataTransfer.dropEffect).toBe('none')
    })

    it('sets data-drag-invalid when dragged item count exceeds maxFiles or single-file limit', () => {
      const f1 = createTestFile('a.png', 100, 'image/png')
      const f2 = createTestFile('b.png', 100, 'image/png')
      const f3 = createTestFile('c.png', 100, 'image/png')

      const single = render(() => (
        <FileField.Root accept="image/*">
          <FileField.Dropzone data-testid="dz-single">Single</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const dzSingle = screen.getByTestId('dz-single')
      fireEvent(dzSingle, createDragEvent('dragenter', [f1, f2]))
      expect(dzSingle.hasAttribute('data-drag-invalid')).toBe(true)
      expect(dzSingle.hasAttribute('data-drag-valid')).toBe(false)
      single.unmount()

      render(() => (
        <FileField.Root multiple maxFiles={2} defaultValue={[f1]}>
          <FileField.Dropzone data-testid="dz-multi">Multi</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const dzMulti = screen.getByTestId('dz-multi')
      // Already has 1 file, dragging 2 more exceeds maxFiles=2
      fireEvent(dzMulti, createDragEvent('dragenter', [f2, f3]))
      expect(dzMulti.hasAttribute('data-drag-invalid')).toBe(true)
    })

    it('ignores non-file drag events (e.g. text selection drags) and recognizes application/x-moz-file', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const mozFile = createTestFile('moz.png', 100, 'application/x-moz-file')

      render(() => (
        <FileField.Root accept="image/*" onValueChange={onValueChange}>
          <FileField.Dropzone data-testid="dropzone">Drop files</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const dropzone = screen.getByTestId('dropzone')

      // Dragging plain text should not activate dragging state
      const textDrag = createDragEvent('dragenter', [], {
        types: ['text/plain'],
        items: [{ kind: 'string', type: 'text/plain' }],
      })
      fireEvent(dropzone, textDrag)
      expect(dropzone.hasAttribute('data-dragging')).toBe(false)

      const textDrop = createDragEvent('drop', [], {
        types: ['text/plain'],
        items: [{ kind: 'string', type: 'text/plain' }],
      })
      fireEvent(dropzone, textDrop)
      expect(onValueChange).not.toHaveBeenCalled()

      // Firefox application/x-moz-file drag type is recognized
      const mozDrag = createDragEvent('dragenter', [mozFile], {
        types: ['application/x-moz-file'],
      })
      fireEvent(dropzone, mozDrag)
      expect(dropzone.hasAttribute('data-dragging')).toBe(true)
      expect(dropzone.hasAttribute('data-drag-valid')).toBe(true)

      fireEvent(dropzone, createDragEvent('drop', [mozFile], { types: ['application/x-moz-file'] }))
      expect(onValueChange).toHaveBeenCalledWith(
        [mozFile],
        expect.objectContaining({ reason: 'drop' }),
      )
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

    it('recursively collects files when dropping a directory with directory={true}', async () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const topFile = createTestFile('readme.md', 50, 'text/markdown')
      const nestedFile = createTestFile('index.ts', 120, 'text/typescript')

      const makeFileEntry = (file: File) => ({
        isFile: true,
        isDirectory: false,
        file: (cb: (f: File) => void) => cb(file),
      })

      const makeDirEntry = (entries: Array<unknown>) => ({
        isFile: false,
        isDirectory: true,
        createReader: () => {
          let read = false
          return {
            readEntries: (cb: (batch: Array<unknown>) => void) => {
              if (!read) {
                read = true
                cb(entries)
              } else {
                cb([])
              }
            },
          }
        },
      })

      const rootDirEntry = makeDirEntry([
        makeFileEntry(topFile),
        makeDirEntry([makeFileEntry(nestedFile)]),
      ])

      render(() => (
        <FileField.Root directory onValueChange={onValueChange}>
          <FileField.Dropzone data-testid="dropzone">Drop folder</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const dropzone = screen.getByTestId('dropzone')
      const dirDrop = createDragEvent('drop', [], {
        items: [
          {
            kind: 'file',
            type: '',
            webkitGetAsEntry: () => rootDirEntry,
          },
        ],
      })

      fireEvent(dropzone, dirDrop)

      await vi.waitFor(() => {
        expect(onValueChange).toHaveBeenCalledWith(
          [topFile, nestedFile],
          expect.objectContaining({ reason: 'drop' }),
        )
      })
    })
  })

  describe('click, keyboard, and nested interactive elements', () => {
    it('opens the file picker on click unless noClick is set', () => {
      const first = render(() => (
        <FileField.Root>
          <FileField.Dropzone data-testid="dz">Click me</FileField.Dropzone>
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const dz = screen.getByTestId('dz')
      const input = screen.getByTestId('input') as HTMLInputElement
      const clickSpy = vi.spyOn(input, 'click')

      expect(dz.getAttribute('role')).toBe('button')
      expect(dz.getAttribute('tabindex')).toBe('0')

      fireEvent.click(dz)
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

      const dzNoClick = screen.getByTestId('dz-noclick')
      const input2 = screen.getByTestId('input-2') as HTMLInputElement
      const clickSpy2 = vi.spyOn(input2, 'click')

      expect(dzNoClick.getAttribute('role')).toBeNull()
      expect(dzNoClick.getAttribute('tabindex')).toBeNull()

      fireEvent.click(dzNoClick)
      expect(clickSpy2).not.toHaveBeenCalled()
    })

    it('does not double-open file picker when clicking a nested Trigger or label inside Dropzone', () => {
      render(() => (
        <FileField.Root>
          <FileField.Dropzone data-testid="dropzone">
            <label data-testid="inner-label">Choose a file</label>
            <FileField.Trigger data-testid="inner-trigger">Browse</FileField.Trigger>
          </FileField.Dropzone>
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const input = screen.getByTestId('input') as HTMLInputElement
      const clickSpy = vi.spyOn(input, 'click')

      // Clicking nested Trigger should open file picker exactly once
      fireEvent.click(screen.getByTestId('inner-trigger'))
      expect(clickSpy).toHaveBeenCalledTimes(1)

      // Clicking nested <label> should not trigger dropzone click handler
      clickSpy.mockClear()
      fireEvent.click(screen.getByTestId('inner-label'))
      expect(clickSpy).not.toHaveBeenCalled()
    })

    it('opens the file picker on Enter and Space keys and respects defaultPrevented', () => {
      let preventKey = false

      render(() => (
        <FileField.Root>
          <FileField.Dropzone
            data-testid="dropzone"
            onKeyDown={(event) => {
              if (preventKey) {
                event.preventDefault()
              }
            }}
          >
            Press Enter or Space
          </FileField.Dropzone>
          <FileField.HiddenInput data-testid="input" />
        </FileField.Root>
      ))
      flush()

      const dropzone = screen.getByTestId('dropzone')
      const input = screen.getByTestId('input') as HTMLInputElement
      const clickSpy = vi.spyOn(input, 'click')

      fireEvent.keyDown(dropzone, { key: 'Enter' })
      expect(clickSpy).toHaveBeenCalledTimes(1)

      fireEvent.keyDown(dropzone, { key: ' ' })
      expect(clickSpy).toHaveBeenCalledTimes(2)

      // Other keys do not open file picker
      fireEvent.keyDown(dropzone, { key: 'Escape' })
      fireEvent.keyDown(dropzone, { key: 'a' })
      expect(clickSpy).toHaveBeenCalledTimes(2)

      // defaultPrevented suppresses opening file picker
      preventKey = true
      fireEvent.keyDown(dropzone, { key: 'Enter' })
      expect(clickSpy).toHaveBeenCalledTimes(2)
    })
  })

  describe('clipboard paste', () => {
    it('supports pasting files when allowPaste is true and ignores paste when false or non-file', () => {
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()
      const file = createTestFile('clip.png', 256, 'image/png')

      const first = render(() => (
        <FileField.Root onValueChange={onValueChange}>
          <FileField.Dropzone data-testid="dz-default">No paste</FileField.Dropzone>
        </FileField.Root>
      ))
      flush()

      const pasteIgnored = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(pasteIgnored, 'clipboardData', { value: { files: [file] } })
      fireEvent(screen.getByTestId('dz-default'), pasteIgnored)
      expect(onValueChange).not.toHaveBeenCalled()
      first.unmount()

      render(() => (
        <FileField.Root onValueChange={onValueChange}>
          <FileField.Dropzone noClick allowPaste data-testid="dropzone">
            Paste here
          </FileField.Dropzone>
          <FileField.ItemList>
            {(f) => (
              <FileField.Item file={f}>
                <FileField.ItemName />
              </FileField.Item>
            )}
          </FileField.ItemList>
        </FileField.Root>
      ))
      flush()

      const dropzone = screen.getByTestId('dropzone')
      // noClick + allowPaste remains focusable via tabindex="0" without role="button"
      expect(dropzone.getAttribute('role')).toBeNull()
      expect(dropzone.getAttribute('tabindex')).toBe('0')

      // Non-file paste is ignored and not defaultPrevented
      const textPaste = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(textPaste, 'clipboardData', { value: { files: [] } })
      fireEvent(dropzone, textPaste)
      expect(textPaste.defaultPrevented).toBe(false)
      expect(onValueChange).not.toHaveBeenCalled()

      // File paste adds file and prevents default
      const filePaste = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(filePaste, 'clipboardData', { value: { files: [file] } })
      fireEvent(dropzone, filePaste)
      expect(filePaste.defaultPrevented).toBe(true)
      expect(onValueChange).toHaveBeenCalledWith(
        [file],
        expect.objectContaining({ reason: 'paste' }),
      )
      expect(screen.getByText('clip.png')).toBeTruthy()
    })
  })

  describe('disabled, readOnly, focus, and Field ARIA integration', () => {
    it('blocks click, keyboard, drag/drop, and paste when disabled or readOnly', () => {
      const file = createTestFile('a.png', 100, 'image/png')
      const onValueChange = vi.fn<NonNullable<FileField.Root.Props['onValueChange']>>()

      const disabledRender = render(() => (
        <FileField.Root disabled onValueChange={onValueChange}>
          <FileField.Dropzone allowPaste data-testid="dz-disabled">
            Disabled
          </FileField.Dropzone>
          <FileField.HiddenInput data-testid="input-disabled" />
        </FileField.Root>
      ))
      flush()

      const dzDisabled = screen.getByTestId('dz-disabled')
      const clickSpy = vi.spyOn(screen.getByTestId('input-disabled') as HTMLInputElement, 'click')

      expect(dzDisabled.getAttribute('aria-disabled')).toBe('true')
      expect(dzDisabled.getAttribute('tabindex')).toBeNull()
      expect(dzDisabled.hasAttribute('data-disabled')).toBe(true)

      fireEvent.click(dzDisabled)
      fireEvent.keyDown(dzDisabled, { key: 'Enter' })
      fireEvent(dzDisabled, createDragEvent('dragenter', [file]))
      fireEvent(dzDisabled, createDragEvent('drop', [file]))
      const pasteEvent = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(pasteEvent, 'clipboardData', { value: { files: [file] } })
      fireEvent(dzDisabled, pasteEvent)

      expect(dzDisabled.hasAttribute('data-dragging')).toBe(false)
      expect(clickSpy).not.toHaveBeenCalled()
      expect(onValueChange).not.toHaveBeenCalled()
      disabledRender.unmount()

      render(() => (
        <FileField.Root readOnly onValueChange={onValueChange}>
          <FileField.Dropzone allowPaste data-testid="dz-readonly">
            ReadOnly
          </FileField.Dropzone>
          <FileField.HiddenInput data-testid="input-readonly" />
        </FileField.Root>
      ))
      flush()

      const dzReadOnly = screen.getByTestId('dz-readonly')
      const clickSpyRO = vi.spyOn(screen.getByTestId('input-readonly') as HTMLInputElement, 'click')

      expect(dzReadOnly.hasAttribute('data-readonly')).toBe(true)
      fireEvent.click(dzReadOnly)
      fireEvent.keyDown(dzReadOnly, { key: ' ' })
      fireEvent(dzReadOnly, createDragEvent('dragenter', [file]))
      fireEvent(dzReadOnly, createDragEvent('drop', [file]))
      fireEvent(dzReadOnly, pasteEvent)

      expect(dzReadOnly.hasAttribute('data-dragging')).toBe(false)
      expect(clickSpyRO).not.toHaveBeenCalled()
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('wires Field ARIA attributes and updates focused/touched state on focus and blur', () => {
      render(() => (
        <Field.Root invalid>
          <Field.Label data-testid="label">Documents</Field.Label>
          <Field.Description data-testid="desc">PDF files only</Field.Description>
          <FileField.Root data-testid="root">
            <FileField.Dropzone data-testid="dropzone">
              <button type="button" data-testid="inner-btn">
                Inner
              </button>
            </FileField.Dropzone>
            <FileField.HiddenInput />
          </FileField.Root>
        </Field.Root>
      ))
      flush()

      const root = screen.getByTestId('root')
      const dropzone = screen.getByTestId('dropzone')
      const label = screen.getByTestId('label')
      const desc = screen.getByTestId('desc')
      const innerBtn = screen.getByTestId('inner-btn')

      expect(dropzone.getAttribute('aria-labelledby')).toBe(label.id)
      expect(dropzone.getAttribute('aria-describedby')).toContain(desc.id)
      expect(dropzone.getAttribute('aria-invalid')).toBe('true')

      fireEvent.focus(dropzone)
      expect(root.hasAttribute('data-focused')).toBe(true)

      // Blurring to an element inside dropzone keeps focus and does not mark touched
      fireEvent.blur(dropzone, { relatedTarget: innerBtn })
      expect(root.hasAttribute('data-focused')).toBe(true)
      expect(root.hasAttribute('data-touched')).toBe(false)

      // Blurring outside dropzone clears focus and marks touched
      fireEvent.blur(dropzone, { relatedTarget: document.body })
      expect(root.hasAttribute('data-focused')).toBe(false)
      expect(root.hasAttribute('data-touched')).toBe(true)
    })
  })
})
