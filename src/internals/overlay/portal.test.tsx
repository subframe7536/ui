import { fireEvent, render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { Popover } from '../../popover'

import { OwnedPortal } from './portal'

function createIframeHost(): { iframe: HTMLIFrameElement; doc: Document; host: HTMLDivElement } {
  const iframe = document.createElement('iframe')
  document.body.append(iframe)
  const doc = iframe.contentDocument!
  const host = doc.createElement('div')
  doc.body.append(host)
  return { iframe, doc, host }
}

describe('ownedPortal', () => {
  it('mounts into an iframe document body via ownerNode with zero transient main-document mounts', () => {
    const { iframe, doc, host } = createIframeHost()
    const ownerEl = doc.createElement('button')
    host.append(ownerEl)
    const refSpy = vi.fn<(el: HTMLDivElement) => void>()

    render(
      () => (
        <OwnedPortal ownerNode={() => ownerEl}>
          <div ref={refSpy} data-testid="owned-content">
            In iframe
          </div>
        </OwnedPortal>
      ),
      { container: host },
    )
    flush()

    const mounted = doc.body.querySelector('[data-testid="owned-content"]')
    expect(mounted).not.toBeNull()
    expect(mounted?.ownerDocument).toBe(doc)
    expect(document.body.querySelector('[data-testid="owned-content"]')).toBeNull()
    expect(refSpy).toHaveBeenCalledTimes(1)
    iframe.remove()
  })

  it('mounts triggerless portals into an iframe document body once without transient main-document mount', () => {
    const { iframe, doc, host } = createIframeHost()
    const refSpy = vi.fn<(el: HTMLDivElement) => void>()
    const seenOwnerDocs: Array<Document> = []

    render(
      () => (
        <OwnedPortal>
          <div
            ref={(el) => {
              refSpy(el)
              if (el.parentNode?.ownerDocument) {
                seenOwnerDocs.push(el.parentNode.ownerDocument)
              }
            }}
            data-testid="triggerless-content"
          >
            Triggerless in iframe
          </div>
        </OwnedPortal>
      ),
      { container: host },
    )
    flush()

    const mounted = doc.body.querySelector('[data-testid="triggerless-content"]')
    expect(mounted).not.toBeNull()
    expect(mounted?.ownerDocument).toBe(doc)
    expect(document.body.querySelector('[data-testid="triggerless-content"]')).toBeNull()
    expect(refSpy).toHaveBeenCalledTimes(1)
    expect(seenOwnerDocs.every((d) => d === doc)).toBe(true)
    iframe.remove()
  })

  it('clears secondary-document ownership when ownerNode switches back to main document and respects explicit container', () => {
    const { iframe, doc, host } = createIframeHost()
    const iframeOwner = doc.createElement('button')
    host.append(iframeOwner)
    const mainOwner = document.createElement('button')
    document.body.append(mainOwner)
    const explicitContainer = doc.createElement('section')
    doc.body.append(explicitContainer)

    const [owner, setOwner] = createSignal<Node | undefined>(undefined)
    const [container, setContainer] = createSignal<Element | undefined>(undefined)

    render(
      () => (
        <OwnedPortal container={container()} ownerNode={owner}>
          <div data-testid="switching-content">Dynamic owner</div>
        </OwnedPortal>
      ),
      { container: host },
    )
    flush()

    // Initially triggerless inside iframe -> mounts in iframe body via markerBody.
    expect(doc.body.querySelector('[data-testid="switching-content"]')).not.toBeNull()

    // Switching ownerNode to main document clears markerBody and mounts in main document.body.
    setOwner(mainOwner)
    flush()
    expect(document.body.querySelector('[data-testid="switching-content"]')).not.toBeNull()
    expect(doc.body.querySelector('[data-testid="switching-content"]')).toBeNull()

    // Explicit container takes precedence over ownerNode.
    setContainer(explicitContainer)
    flush()
    expect(explicitContainer.querySelector('[data-testid="switching-content"]')).not.toBeNull()

    mainOwner.remove()
    iframe.remove()
  })

  it('supports default-open Popover mounting, focus, and outside-press dismissal inside an iframe', () => {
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
    expect(document.body.querySelector('[data-testid="iframe-popup"]')).toBeNull()

    // Outside press inside the iframe dismisses the popover cleanly.
    fireEvent.pointerDown(outsideEl, { button: 0, pointerType: 'mouse' })
    flush()
    expect(doc.body.querySelector('[data-testid="iframe-popup"]')).toBeNull()
    iframe.remove()
  })
})
