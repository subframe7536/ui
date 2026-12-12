import type { JSX } from '@solidjs/web'
import { For, Show } from 'solid-js'

import { CSPProvider } from '../csp-provider'
import { Input } from '../input'
import { OTPField } from '../otp-field'
import { ScrollArea } from '../scroll-area'
import { Textarea } from '../textarea'

import { OwnedPortal } from './overlay/portal'

export function InputTextareaFixture(): JSX.Element {
  return (
    <form data-testid="ssr-form">
      <Input name="u-input" defaultValue="server-input" data-testid="u-input" />
      <Input name="c-input" value="ctrl-input" data-testid="c-input" />
      <Textarea name="u-textarea" defaultValue="server-textarea" data-testid="u-textarea" />
      <Textarea name="c-textarea" value="ctrl-textarea" data-testid="c-textarea" />
    </form>
  )
}

export function OTPFieldFixture(props: { slots?: () => Array<string> }): JSX.Element {
  const defaultSlots = ['a', 'b', 'c']
  return (
    <OTPField.Root length={3} defaultValue="456">
      <For each={props.slots ? props.slots() : defaultSlots}>
        {(slotKey) => <OTPField.Input data-slot-key={slotKey} />}
      </For>
    </OTPField.Root>
  )
}

export function ScrollAreaFixture(props: {
  showFirst?: () => boolean
  disableStyleElements?: boolean
  nonce?: string
}): JSX.Element {
  return (
    <CSPProvider disableStyleElements={props.disableStyleElements} nonce={props.nonce}>
      <div data-testid="scroll-wrapper">
        <Show when={props.showFirst ? props.showFirst() : true}>
          <ScrollArea.Root>
            <ScrollArea.Viewport>First</ScrollArea.Viewport>
          </ScrollArea.Root>
        </Show>
        <ScrollArea.Root>
          <ScrollArea.Viewport>Second</ScrollArea.Viewport>
        </ScrollArea.Root>
      </div>
    </CSPProvider>
  )
}

export function OwnedPortalFixture(): JSX.Element {
  return (
    <div data-testid="portal-wrapper">
      <span data-testid="before">Before</span>
      <Show when>
        <OwnedPortal>
          <div data-testid="hydrated-portal-content">Portal Body</div>
        </OwnedPortal>
      </Show>
      <span data-testid="after">After</span>
    </div>
  )
}
