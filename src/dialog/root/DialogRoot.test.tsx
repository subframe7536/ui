import { fireEvent, render, screen } from '@solidjs/testing-library'
import { Show, createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { REASONS } from '../../internals/reasons'
import { Select } from '../../select'
import { Dialog } from '../index'
import type { DialogRootActions } from '../index'

describe('dialog.Root', () => {
  it('opens and closes with aligned ARIA and data attributes', () => {
    render(() => (
      <Dialog.Root>
        <Dialog.Trigger>Open Dialog</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop data-testid="backdrop" />
          <Dialog.Viewport>
            <Dialog.Popup>
              <Dialog.Title>Delete Item</Dialog.Title>
              <Dialog.Description>This action cannot be undone.</Dialog.Description>
              <Dialog.Close>Cancel</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const trigger = screen.getByRole('button', { name: 'Open Dialog' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(dialog.hasAttribute('data-open')).toBe(true)
    expect(dialog.getAttribute('aria-labelledby')).toBe(
      screen.getByRole('heading', { name: 'Delete Item' }).id,
    )
    expect(dialog.getAttribute('aria-describedby')).toBe(
      screen.getByText('This action cannot be undone.').id,
    )
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(dialog.id)
    expect(trigger.hasAttribute('data-popup-open')).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('keeps accessible names and descriptions in sync when label parts change', () => {
    const [showTitle, setShowTitle] = createSignal(true)
    const [showDesc, setShowDesc] = createSignal(true)

    render(() => (
      <Dialog.Root defaultOpen modal={false}>
        <Dialog.Portal>
          <Dialog.Popup>
            <Show when={showTitle()}>
              <Dialog.Title id="sync-title">Title</Dialog.Title>
            </Show>
            <Show when={showDesc()}>
              <Dialog.Description id="sync-desc">Description</Dialog.Description>
            </Show>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('aria-labelledby')).toBe('sync-title')
    expect(dialog.getAttribute('aria-describedby')).toBe('sync-desc')

    setShowTitle(false)
    flush()
    expect(dialog.hasAttribute('aria-labelledby')).toBe(false)

    setShowDesc(false)
    flush()
    expect(dialog.hasAttribute('aria-describedby')).toBe(false)

    setShowTitle(true)
    flush()
    expect(dialog.getAttribute('aria-labelledby')).toBe('sync-title')
  })

  it('rewires dismiss interactions after closing and reopening', () => {
    render(() => (
      <div>
        <button>Outside</button>
        <Dialog.Root modal={false}>
          <Dialog.Trigger>Open</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Popup>Content</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const trigger = screen.getByRole('button', { name: 'Open' })
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }), { button: 0 })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  describe('prop: onOpenChange', () => {
    it('closes on Escape and emits Base UI eventDetails with cancel support', () => {
      const reasons: Array<string> = []
      let shouldCancel = true

      render(() => (
        <Dialog.Root
          defaultOpen
          onOpenChange={(_open, details) => {
            reasons.push(details.reason)
            if (shouldCancel) {
              details.cancel()
            }
          }}
        >
          <Dialog.Trigger>Open</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Popup>
              <Dialog.Title>Title</Dialog.Title>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(reasons).toEqual([REASONS.escapeKey])
      expect(screen.getByRole('dialog')).toBeTruthy()

      shouldCancel = false
      fireEvent.keyDown(document, { key: 'Escape' })
      expect(reasons).toEqual([REASONS.escapeKey, REASONS.escapeKey])
      expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('calls onOpenChange with outside-press when user clicks backdrop while modal dialog is open', () => {
      const handleOpenChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Dialog.Root defaultOpen onOpenChange={handleOpenChange}>
          <Dialog.Portal>
            <Dialog.Backdrop data-testid="backdrop" />
            <Dialog.Popup>Content</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      fireEvent.pointerDown(screen.getByTestId('backdrop'), { button: 0 })
      expect(handleOpenChange).toHaveBeenCalledTimes(1)
      expect(handleOpenChange.mock.calls[0]?.[0]).toBe(false)
      expect(handleOpenChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.outsidePress)
    })

    it('calls onOpenChange with outside-press when user clicks outside while non-modal dialog is open', () => {
      const handleOpenChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <div>
          <button>Outside</button>
          <Dialog.Root defaultOpen modal={false} onOpenChange={handleOpenChange}>
            <Dialog.Portal>
              <Dialog.Popup>Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }), { button: 0 })
      expect(handleOpenChange).toHaveBeenCalledTimes(1)
      expect(handleOpenChange.mock.calls[0]?.[0]).toBe(false)
      expect(handleOpenChange.mock.calls[0]?.[1]?.reason).toBe(REASONS.outsidePress)
    })

    it('does not change open state on non-main button clicks', () => {
      const handleOpenChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <Dialog.Root onOpenChange={handleOpenChange}>
          <Dialog.Trigger>Open</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Popup>Content</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      fireEvent.click(screen.getByRole('button', { name: 'Open' }), { button: 2 })
      expect(handleOpenChange).not.toHaveBeenCalled()
      expect(screen.queryByRole('dialog')).toBeNull()
    })

    it('does not close on a right-button outside press', () => {
      const handleOpenChange = vi.fn<(...args: Array<any>) => any>()

      render(() => (
        <div>
          <button>Outside</button>
          <Dialog.Root defaultOpen modal={false} onOpenChange={handleOpenChange}>
            <Dialog.Portal>
              <Dialog.Popup>Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }), { button: 2 })
      expect(handleOpenChange).not.toHaveBeenCalled()
      expect(screen.getByRole('dialog')).toBeTruthy()
    })
  })

  describe('prop: modal & aria-hidden', () => {
    it('makes other interactive elements on the page aria-hidden when a modal dialog is open', () => {
      render(() => (
        <div>
          <button data-testid="outside-btn">Outside</button>
          <Dialog.Root defaultOpen modal>
            <Dialog.Portal>
              <Dialog.Popup>Modal Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      expect(screen.getByRole('dialog').getAttribute('aria-modal')).toBe('true')
      expect(screen.getByTestId('outside-btn').closest('[aria-hidden="true"]')).not.toBeNull()
    })

    it('does not make other interactive elements aria-hidden when a non-modal dialog is open', () => {
      render(() => (
        <div>
          <button data-testid="outside-btn">Outside</button>
          <Dialog.Root defaultOpen modal={false}>
            <Dialog.Portal>
              <Dialog.Popup>Non-Modal Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      expect(screen.getByRole('dialog').hasAttribute('aria-modal')).toBe(false)
      expect(screen.getByTestId('outside-btn').closest('[aria-hidden="true"]')).toBeNull()
    })

    it('supports non-modal, trap-focus, alertdialog role, and disablePointerDismissal', () => {
      render(() => (
        <div>
          <button>Outside</button>
          <Dialog.Root defaultOpen modal="trap-focus" role="alertdialog" disablePointerDismissal>
            <Dialog.Portal>
              <Dialog.Popup>Alert Body</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      const alertDialog = screen.getByRole('alertdialog')
      expect(alertDialog.getAttribute('aria-modal')).toBeNull()

      fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }), { button: 0 })
      expect(screen.getByRole('alertdialog')).toBeTruthy()
    })

    it('closes a trap-focus dialog without a backdrop on outside press', () => {
      render(() => (
        <div>
          <button>Outside</button>
          <Dialog.Root defaultOpen modal="trap-focus">
            <Dialog.Portal>
              <Dialog.Popup>Trap Focus Dialog</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }), { button: 0 })
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  describe('nested and sibling dialogs', () => {
    it('tracks nested dialogs and closes only the top dialog on Escape', () => {
      render(() => (
        <Dialog.Root defaultOpen>
          <Dialog.Trigger>Outer</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Popup data-testid="outer-popup">
              <Dialog.Title>Outer Title</Dialog.Title>
              <Dialog.Root>
                <Dialog.Trigger>Open Inner</Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Popup data-testid="inner-popup">
                    <Dialog.Title>Inner Title</Dialog.Title>
                  </Dialog.Popup>
                </Dialog.Portal>
              </Dialog.Root>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      const outerPopup = screen.getByTestId('outer-popup')
      expect(outerPopup.hasAttribute('data-nested-dialog-open')).toBe(false)

      fireEvent.click(screen.getByRole('button', { name: 'Open Inner' }))

      const innerPopup = screen.getByTestId('inner-popup')
      expect(innerPopup.hasAttribute('data-nested')).toBe(true)
      expect(outerPopup.hasAttribute('data-nested-dialog-open')).toBe(true)
      expect(outerPopup.style.getPropertyValue('--nested-dialogs')).toBe('1')

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByTestId('inner-popup')).toBeNull()
      expect(screen.getByTestId('outer-popup')).toBeTruthy()
      expect(outerPopup.hasAttribute('data-nested-dialog-open')).toBe(false)
    })

    it('closes one sibling dialog per Escape press when several open together', () => {
      render(() => (
        <div>
          <Dialog.Root defaultOpen modal={false}>
            <Dialog.Portal>
              <Dialog.Popup data-testid="dialog-1">First</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
          <Dialog.Root defaultOpen modal={false}>
            <Dialog.Portal>
              <Dialog.Popup data-testid="dialog-2">Second</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      expect(screen.getByTestId('dialog-1')).toBeTruthy()
      expect(screen.getByTestId('dialog-2')).toBeTruthy()

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByTestId('dialog-2')).toBeNull()
      expect(screen.getByTestId('dialog-1')).toBeTruthy()

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByTestId('dialog-1')).toBeNull()
    })

    it('should not dismiss the dialog when dismissing outside a nested select popup', () => {
      render(() => (
        <Dialog.Root defaultOpen modal={false}>
          <Dialog.Portal>
            <Dialog.Popup data-testid="parent-dialog">
              <p>Dialog text</p>
              <Select.Root defaultOpen defaultValue="a">
                <Select.Trigger>
                  <Select.Value />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Positioner>
                    <Select.Popup>
                      <Select.Item value="a">
                        <Select.ItemText>Alpha</Select.ItemText>
                      </Select.Item>
                    </Select.Popup>
                  </Select.Positioner>
                </Select.Portal>
              </Select.Root>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ))

      expect(screen.getByRole('listbox')).toBeTruthy()
      fireEvent.pointerDown(screen.getByText('Dialog text'), { button: 0 })
      expect(screen.queryByRole('listbox')).toBeNull()
      expect(screen.getByTestId('parent-dialog')).toBeTruthy()
    })
  })

  describe('touch outside press', () => {
    it('does not close when another touch is still active on pointerup', () => {
      render(() => (
        <div>
          <button>Outside</button>
          <Dialog.Root defaultOpen modal={false}>
            <Dialog.Portal>
              <Dialog.Popup>Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))

      const outside = screen.getByRole('button', { name: 'Outside' })
      const down1 = new Event('pointerdown', { bubbles: true })
      Object.assign(down1, {
        button: 0,
        pointerType: 'touch',
        pointerId: 1,
        clientX: 0,
        clientY: 0,
      })
      const down2 = new Event('pointerdown', { bubbles: true })
      Object.assign(down2, {
        button: 0,
        pointerType: 'touch',
        pointerId: 2,
        clientX: 10,
        clientY: 0,
      })
      const up1 = new Event('pointerup', { bubbles: true })
      Object.assign(up1, { button: 0, pointerType: 'touch', pointerId: 1 })
      const up2 = new Event('pointerup', { bubbles: true })
      Object.assign(up2, { button: 0, pointerType: 'touch', pointerId: 2 })

      fireEvent(outside, down1)
      fireEvent(outside, down2)
      fireEvent(outside, up1)
      expect(screen.getByRole('dialog')).toBeTruthy()

      fireEvent(outside, up2)
      expect(screen.getByRole('dialog')).toBeTruthy()
    })
  })

  it('supports controlled open, function class/style, ref composition, and render prop', () => {
    const [open, setOpen] = createSignal(false)
    let popupNode: HTMLElement | undefined

    render(() => (
      <Dialog.Root open={open()} onOpenChange={(next) => setOpen(next)} modal={false}>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup
            ref={(el) => {
              popupNode = el
            }}
            class={(state) => (state.open ? 'dialog-open' : 'dialog-closed')}
            style={(state) => ({ opacity: state.open ? '1' : '0' })}
            render={(props, state) => <section {...props} data-custom-open={String(state.open)} />}
          >
            Controlled Content
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog.tagName).toBe('SECTION')
    expect(dialog).toBe(popupNode)
    expect(dialog.className).toContain('dialog-open')
    expect(dialog.style.opacity).toBe('1')
    expect(dialog.getAttribute('data-custom-open')).toBe('true')
  })

  it('supports actionsRef.close() with imperative-action reason and onOpenChangeComplete', () => {
    let actions: DialogRootActions | undefined
    const reasons: Array<string> = []
    const completeCalls: Array<boolean> = []

    render(() => (
      <Dialog.Root
        defaultOpen
        modal={false}
        actionsRef={(a) => {
          actions = a
        }}
        onOpenChange={(_open, details) => {
          reasons.push(details.reason)
        }}
        onOpenChangeComplete={(next) => {
          completeCalls.push(next)
        }}
      >
        <Dialog.Portal>
          <Dialog.Popup>Imperative Dialog</Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    ))

    expect(screen.getByRole('dialog')).toBeTruthy()
    actions?.close()
    flush()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(reasons).toEqual([REASONS.imperativeAction])
    expect(completeCalls).toEqual([false])
  })

  it('supports details.allowPropagation() on Escape dismissal', () => {
    const outerKeyDown = vi.fn<(...args: Array<any>) => any>()

    render(() => (
      <div onKeyDown={outerKeyDown}>
        <Dialog.Root
          defaultOpen
          modal={false}
          onOpenChange={(_open, details) => {
            details.allowPropagation()
          }}
        >
          <Dialog.Portal>
            <Dialog.Popup>Propagate</Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    ))

    const popup = screen.getByRole('dialog')
    fireEvent.keyDown(popup, { key: 'Escape', bubbles: true })
    expect(outerKeyDown).toHaveBeenCalledTimes(1)
  })
})
