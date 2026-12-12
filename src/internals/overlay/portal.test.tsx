import { render } from '@solidjs/testing-library'
import { flush } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { OwnedPortal } from './portal'

describe('ownedPortal', () => {
  it('mounts into the ownerNode document body when rendered in a secondary document', () => {
    const secondaryDoc = document.implementation.createHTMLDocument('secondary')
    const host = secondaryDoc.createElement('div')
    secondaryDoc.body.append(host)
    const ownerEl = secondaryDoc.createElement('button')
    host.append(ownerEl)

    render(
      () => (
        <OwnedPortal ownerNode={() => ownerEl}>
          <div data-testid="owned-content">In secondary doc</div>
        </OwnedPortal>
      ),
      { container: host },
    )
    flush()

    const mounted = secondaryDoc.body.querySelector('[data-testid="owned-content"]')
    expect(mounted).not.toBeNull()
    expect(mounted?.ownerDocument).toBe(secondaryDoc)
    expect(document.body.querySelector('[data-testid="owned-content"]')).toBeNull()
  })

  it('mounts triggerless portals into the owning document body via the DOM marker', () => {
    const secondaryDoc = document.implementation.createHTMLDocument('triggerless')
    const host = secondaryDoc.createElement('div')
    secondaryDoc.body.append(host)

    render(
      () => (
        <OwnedPortal>
          <div data-testid="triggerless-content">Triggerless in secondary doc</div>
        </OwnedPortal>
      ),
      { container: host },
    )
    flush()

    const mounted = secondaryDoc.body.querySelector('[data-testid="triggerless-content"]')
    expect(mounted).not.toBeNull()
    expect(mounted?.ownerDocument).toBe(secondaryDoc)
    expect(document.body.querySelector('[data-testid="triggerless-content"]')).toBeNull()
  })
})
