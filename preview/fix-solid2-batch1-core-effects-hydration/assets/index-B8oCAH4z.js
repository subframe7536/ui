import{a as e,o as t,s as n,t as r}from"./mdx-components-DoYYVvgq.js";function i(i){let a=Object.assign({a:`a`,code:`code`,h2:`h2`,h3:`h3`,kbd:`kbd`,li:`li`,p:`p`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[t(a.h2,{id:`base-ui-events`,children:`Base UI events`}),`
`,n(a.p,{children:[`Change events such as `,t(a.code,{children:`onOpenChange`}),`, `,t(a.code,{children:`onValueChange`}),`, and `,t(a.code,{children:`onPressedChange`}),` are custom to `,t(a.code,{children:`@subf/ui`}),`. They can be emitted by various different DOM events, effects, or programmatic actions:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_11u7pd">onOpenChange</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> void</span></span>
<span class="line"><span class="__shiki_11u7pd">onValueChange</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">value</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> void</span></span>
<span class="line"><span class="__shiki_11u7pd">onPressedChange</span><span class="__shiki_1zt9fc">: (</span><span class="__shiki_2c9pt5">pressed</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1k5ro0"> void</span></span></code></pre>`,lang:`typescript`,code:`onOpenChange: (open, eventDetails) => void
onValueChange: (value, eventDetails) => void
onPressedChange: (pressed, eventDetails) => void`,title:`Event signatures`}),`
`,n(a.p,{children:[`The `,t(a.code,{children:`eventDetails`}),` object is passed as the second argument to change event handlers. It lets you customize how the event is handled and conditionally run side effects based on the reason or underlying DOM event that caused the change:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">interface</span><span class="__shiki_11u7pd"> BaseUIChangeEventDetails</span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_2c9pt5">  reason</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> string</span></span>
<span class="line"><span class="__shiki_2c9pt5">  event</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_11u7pd"> Event</span></span>
<span class="line"><span class="__shiki_27bdsv">  cancel</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span></span>
<span class="line"><span class="__shiki_27bdsv">  allowPropagation</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> void</span></span>
<span class="line"><span class="__shiki_2c9pt5">  isCanceled</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_2c9pt5">  isPropagationAllowed</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1xjoh3"> boolean</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`typescript`,code:`interface BaseUIChangeEventDetails {
  reason: string
  event: Event
  cancel: () => void
  allowPropagation: () => void
  isCanceled: boolean
  isPropagationAllowed: boolean
}`,title:`eventDetails object`}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`reason`}),`: Identifies why the change event occurred (for example `,t(a.code,{children:`'trigger-press'`}),`, `,t(a.code,{children:`'escape-key'`}),`, `,t(a.code,{children:`'outside-press'`}),`, `,t(a.code,{children:`'item-press'`}),`, `,t(a.code,{children:`'keyboard'`}),`, `,t(a.code,{children:`'imperative-action'`}),`, or `,t(a.code,{children:`'none'`}),`). Most IDEs autocomplete possible values after typing `,t(a.code,{children:`reason === '`}),`.`]}),`
`,n(a.li,{children:[t(a.code,{children:`event`}),`: The underlying native DOM event that caused the change.`]}),`
`,n(a.li,{children:[t(a.code,{children:`cancel()`}),`: Stops the component from changing its internal state.`]}),`
`,n(a.li,{children:[t(a.code,{children:`allowPropagation()`}),`: Allows the DOM event to propagate in cases where `,t(a.code,{children:`@subf/ui`}),` stops propagation by default.`]}),`
`,n(a.li,{children:[t(a.code,{children:`isCanceled`}),`: Indicates whether the change event has been canceled.`]}),`
`,n(a.li,{children:[t(a.code,{children:`isPropagationAllowed`}),`: Indicates whether the DOM event is allowed to propagate.`]}),`
`]}),`
`,t(a.h3,{id:`canceling-a-base-ui-event`,children:`Canceling a Base UI event`}),`
`,n(a.p,{children:[`An event can be canceled with the `,t(a.code,{children:`cancel()`}),` method on `,t(a.code,{children:`eventDetails`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PersistentTriggerTooltip</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'trigger-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">>Hover me&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">>Tooltip content&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Tooltip } from '@subf/ui/tooltip'

export default function PersistentTriggerTooltip() {
  return (
    <Tooltip.Root
      onOpenChange={(open, eventDetails) => {
        if (eventDetails.reason === 'trigger-press') {
          eventDetails.cancel()
        }
      }}
    >
      <Tooltip.Trigger>Hover me</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={8}>
          <Tooltip.Popup>Tooltip content</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}`,title:`Prevent a tooltip from closing when pressing the trigger`}),`
`,n(a.p,{children:[`This lets you leave the component uncontrolled while selectively preventing internal state updates. When a component is controlled, `,t(a.code,{children:`cancel()`}),` is still the right way to decline a change: a request that is merely ignored stays pending until the controlled prop changes, so a later close is still reported.`]}),`
`,t(a.h3,{id:`allowing-propagation-of-the-dom-event`,children:`Allowing propagation of the DOM event`}),`
`,n(a.p,{children:[`In most components, pressing `,t(a.kbd,{children:`Esc`}),` stops event propagation so parent popups do not close simultaneously. You can opt out of this behavior with `,t(a.code,{children:`allowPropagation()`}),`:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Tooltip } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/tooltip'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> PropagatingEscapeTooltip</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'escape-key'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          eventDetails.</span><span class="__shiki_27bdsv">allowPropagation</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">>Hover me&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_29s5v0"> sideOffset</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1xjoh3">8</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">>Tooltip content&#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Positioner</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Tooltip.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Tooltip } from '@subf/ui/tooltip'

export default function PropagatingEscapeTooltip() {
  return (
    <Tooltip.Root
      onOpenChange={(open, eventDetails) => {
        if (eventDetails.reason === 'escape-key') {
          eventDetails.allowPropagation()
        }
      }}
    >
      <Tooltip.Trigger>Hover me</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={8}>
          <Tooltip.Popup>Tooltip content</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}`,title:`Allowing propagation of the event`}),`
`,t(a.h2,{id:`preventing-base-ui-from-handling-a-dom-event`,children:`Preventing Base UI from handling a DOM event`}),`
`,n(a.p,{children:[`To prevent `,t(a.code,{children:`@subf/ui`}),` from handling a DOM event such as `,t(a.code,{children:`onClick`}),` or `,t(a.code,{children:`onPaste`}),`, call `,t(a.code,{children:`event.preventBaseUIHandler()`}),` inside your handler:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { NumberField } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/number-field'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> CustomPasteNumberField</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">NumberField.Input</span></span>
<span class="line"><span class="__shiki_29s5v0">          onPaste</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1zt9fc">            event.</span><span class="__shiki_27bdsv">preventBaseUIHandler</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">          }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">        /></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Group</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">NumberField.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { NumberField } from '@subf/ui/number-field'

export default function CustomPasteNumberField() {
  return (
    <NumberField.Root>
      <NumberField.Group>
        <NumberField.Input
          onPaste={(event) => {
            event.preventBaseUIHandler()
          }}
        />
      </NumberField.Group>
    </NumberField.Root>
  )
}`,title:`Prevent default component behavior`}),`
`,n(a.p,{children:[`This lets your handler take over the interaction and pairs well with `,t(a.a,{href:`#controlling-components-with-state`,children:`controlled state`}),` to tailor component behavior to your app. If the interaction triggers a change event, `,t(a.a,{href:`#canceling-a-base-ui-event`,children:`canceling it`}),` for a specific `,t(a.code,{children:`reason`}),` is more explicit.`]}),`
`,n(a.p,{children:[`In some cases, native document or window listeners are used directly instead of JSX event props, so `,t(a.code,{children:`preventBaseUIHandler()`}),` has no effect on those listeners.`]}),`
`,t(a.h2,{id:`controlling-components-with-state`,children:`Controlling components with state`}),`
`,n(a.p,{children:[`Components are uncontrolled by default, meaning they manage their own state internally (`,t(a.code,{children:`defaultOpen`}),`, `,t(a.code,{children:`defaultValue`}),`, `,t(a.code,{children:`defaultChecked`}),`).`]}),`
`,n(a.p,{children:[`To control a component externally, pass a reactive signal value to props such as `,t(a.code,{children:`open`}),`, `,t(a.code,{children:`value`}),`, or `,t(a.code,{children:`checked`}),` and update it in the corresponding change handler (`,t(a.code,{children:`onOpenChange`}),`, `,t(a.code,{children:`onValueChange`}),`, `,t(a.code,{children:`onCheckedChange`}),`). For example, you can open a `,t(a.a,{href:`/components/dialog`,children:`Dialog`}),` after a timeout without a trigger:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal, onCleanup, onMount } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> default</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> DelayedDialog</span><span class="__shiki_1mh1ba">() </span><span class="__shiki_1zt9fc">{</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_27bdsv">  onMount</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">    const</span><span class="__shiki_1xjoh3"> timeout</span><span class="__shiki_1k5ro0"> =</span><span class="__shiki_1zt9fc"> window.</span><span class="__shiki_27bdsv">setTimeout</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setOpen</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">), </span><span class="__shiki_1xjoh3">1000</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"><span class="__shiki_27bdsv">    onCleanup</span><span class="__shiki_1zt9fc">(() </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> window.</span><span class="__shiki_27bdsv">clearTimeout</span><span class="__shiki_1zt9fc">(timeout))</span></span>
<span class="line"><span class="__shiki_1zt9fc">  })</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_29s5v0"> open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">setOpen</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Welcome&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">>No trigger is needed in this case.&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Description</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,lang:`tsx`,code:`import { Dialog } from '@subf/ui/dialog'
import { createSignal, onCleanup, onMount } from 'solid-js'

export default function DelayedDialog() {
  const [open, setOpen] = createSignal(false)

  onMount(() => {
    const timeout = window.setTimeout(() => setOpen(true), 1000)
    onCleanup(() => window.clearTimeout(timeout))
  })

  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Welcome</Dialog.Title>
          <Dialog.Description>No trigger is needed in this case.</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,title:`Controlled dialog`}),`
`,t(a.p,{children:`Controlling state also lets you read and coordinate component state outside of the root component.`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/customization`,path:`handbook/customization/index`},e)),c={info:{title:`Customization`,description:`A guide to customizing the behavior of @subf/ui components using change event details, preventBaseUIHandler(), and controlled state.`,section:`Handbook`},metadata:{title:`Customization — @subf/ui`,description:`A guide to customizing the behavior of @subf/ui components using change event details, preventBaseUIHandler(), and controlled state.`,meta:[{property:`og:title`,content:`Customization — @subf/ui`},{property:`og:description`,content:`A guide to customizing the behavior of @subf/ui components using change event details, preventBaseUIHandler(), and controlled state.`},{property:`og:url`,content:`https://ui.subf.dev/handbook/customization`},{name:`twitter:title`,content:`Customization — @subf/ui`},{name:`twitter:description`,content:`A guide to customizing the behavior of @subf/ui components using change event details, preventBaseUIHandler(), and controlled state.`},{name:`twitter:url`,content:`https://ui.subf.dev/handbook/customization`}],links:[{rel:`canonical`,href:`https://ui.subf.dev/handbook/customization`},{rel:`alternate`,href:`/preview/fix-solid2-batch1-core-effects-hydration/handbook/customization.md`}]}},l={title:`Customization`,description:`A guide to customizing the behavior of @subf/ui components using change event details, preventBaseUIHandler(), and controlled state.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/customization`},u=[{depth:2,text:`Base UI events`,slug:`base-ui-events`},{depth:3,text:`Canceling a Base UI event`,slug:`canceling-a-base-ui-event`},{depth:3,text:`Allowing propagation of the DOM event`,slug:`allowing-propagation-of-the-dom-event`},{depth:2,text:`Preventing Base UI from handling a DOM event`,slug:`preventing-base-ui-from-handling-a-dom-event`},{depth:2,text:`Controlling components with state`,slug:`controlling-components-with-state`}];export{s as default,l as frontmatter,u as headings,c as route};