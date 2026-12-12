import { fireEvent, render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { Combobox } from '../../combobox'
import { Dialog } from '../../dialog'
import { Popover } from '../../popover'
import { Select } from '../../select'
import { Toast } from '../../toast'

function createIframeHost(): { iframe: HTMLIFrameElement; doc: Document; host: HTMLDivElement } {
  const iframe = document.createElement('iframe')
  document.body.append(iframe)
  const doc = iframe.contentDocument!
  const host = doc.createElement('div')
  doc.body.append(host)
  return { iframe, doc, host }
}

describe('overlay Portal owner-document fallback', () => {
  it('mounts anchored Popover (defaultOpen and interactive) in an iframe document body and dismisses on iframe outside press', () => {
    const { iframe, doc, host } = createIframeHost()
    const outsideEl = doc.createElement('div')
    outsideEl.textContent = 'Outside iframe area'
    doc.body.append(outsideEl)

    render(
      () => (
        <Popover.Root defaultOpen>
          <Popover.Trigger>Iframe Trigger</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup data-testid="iframe-popup">
                <button type="button">Iframe Action</button>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      ),
      { container: host },
    )
    flush()

    const popup = doc.body.querySelector('[data-testid="iframe-popup"]')
    expect(popup).not.toBeNull()
    expect(popup?.ownerDocument).toBe(doc)
    expect(document.body.querySelector('[data-testid="iframe-popup"]')).toBeNull()

    fireEvent.pointerDown(outsideEl, { button: 0, pointerType: 'mouse' })
    flush()
    expect(doc.body.querySelector('[data-testid="iframe-popup"]')).toBeNull()
    iframe.remove()
  })

  it('mounts anchored Dialog, Select, and Combobox portals in an iframe document body with keepMounted support', () => {
    const { iframe, doc, host } = createIframeHost()

    render(
      () => (
        <div>
          <Dialog.Root>
            <Dialog.Trigger data-testid="dialog-trigger">Open Dialog</Dialog.Trigger>
            <Dialog.Portal keepMounted>
              <Dialog.Popup data-testid="iframe-dialog">Dialog Content</Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>

          <Select.Root defaultOpen>
            <Select.Trigger data-testid="select-trigger">Choose</Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup data-testid="iframe-select">
                  <Select.Item value="a">Alpha</Select.Item>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>

          <Combobox.Root defaultOpen items={['one', 'two']}>
            <Combobox.Input data-testid="combobox-input" />
            <Combobox.Portal>
              <Combobox.Positioner>
                <Combobox.Popup data-testid="iframe-combobox">
                  <Combobox.List>
                    {(item: string) => <Combobox.Item value={item}>{item}</Combobox.Item>}
                  </Combobox.List>
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </div>
      ),
      { container: host },
    )
    flush()

    expect(doc.body.querySelector('[data-testid="iframe-dialog"]')?.ownerDocument).toBe(doc)
    expect(doc.body.querySelector('[data-testid="iframe-select"]')?.ownerDocument).toBe(doc)
    expect(doc.body.querySelector('[data-testid="iframe-combobox"]')?.ownerDocument).toBe(doc)
    expect(document.body.querySelector('[data-testid="iframe-dialog"]')).toBeNull()
    expect(document.body.querySelector('[data-testid="iframe-select"]')).toBeNull()
    expect(document.body.querySelector('[data-testid="iframe-combobox"]')).toBeNull()

    iframe.remove()
  })

  it('gives explicit container precedence over owner-document fallback, including ShadowRoot and ToastPortal', () => {
    const { iframe, doc, host } = createIframeHost()
    const explicitIframeContainer = doc.createElement('section')
    doc.body.append(explicitIframeContainer)

    const shadowHost = document.createElement('div')
    document.body.append(shadowHost)
    const shadowRoot = shadowHost.attachShadow({ mode: 'open' })

    const [container, setContainer] = createSignal<Element | ShadowRoot | undefined>(
      explicitIframeContainer,
    )

    render(
      () => (
        <div>
          <Popover.Root defaultOpen>
            <Popover.Trigger>Trigger</Popover.Trigger>
            <Popover.Portal container={container()}>
              <Popover.Positioner>
                <Popover.Popup data-testid="explicit-popover">Body</Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>

          <Toast.Provider>
            <Toast.Portal container={shadowRoot}>
              <Toast.Viewport data-testid="shadow-toast-viewport" />
            </Toast.Portal>
          </Toast.Provider>
        </div>
      ),
      { container: host },
    )
    flush()

    expect(explicitIframeContainer.querySelector('[data-testid="explicit-popover"]')).not.toBeNull()
    expect(shadowRoot.querySelector('[data-testid="shadow-toast-viewport"]')).not.toBeNull()

    setContainer(shadowRoot)
    flush()
    expect(shadowRoot.querySelector('[data-testid="explicit-popover"]')).not.toBeNull()
    expect(explicitIframeContainer.querySelector('[data-testid="explicit-popover"]')).toBeNull()

    setContainer(undefined)
    flush()
    expect(doc.body.querySelector('[data-testid="explicit-popover"]')).not.toBeNull()

    shadowHost.remove()
    iframe.remove()
  })
})
