import{a as e,o as t,s as n,t as r}from"./mdx-components-uLeXUOyU.js";function i(i){let a=Object.assign({code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`},r(),i.components),{CodeBlock:s}=a;return s||o(`CodeBlock`,!0),n(e,{children:[t(a.h2,{id:`base-ui-events`,children:`Base UI events`}),`
`,n(a.p,{children:[`Interactive components in `,t(a.code,{children:`@subf/ui`}),` pass an `,t(a.code,{children:`eventDetails`}),` object as the second argument to change callbacks such as `,t(a.code,{children:`onOpenChange`}),` and `,t(a.code,{children:`onValueChange`}),`. This object exposes why the change occurred and lets you cancel or adjust the update:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> ControlledDialog</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">open</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setOpen</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">false</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Root</span></span>
<span class="line"><span class="__shiki_29s5v0">      open</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">open</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_29s5v0">      onOpenChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">nextOpen</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_2c9pt5">eventDetails</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (eventDetails.reason </span><span class="__shiki_1k5ro0">===</span><span class="__shiki_141hbl"> 'outside-press'</span><span class="__shiki_1zt9fc">) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          eventDetails.</span><span class="__shiki_27bdsv">cancel</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1k5ro0">          return</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_27bdsv">        setOpen</span><span class="__shiki_1zt9fc">(nextOpen)</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">>Open dialog&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Backdrop</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">>Unsaved changes&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Title</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">          &#x3C;</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">>Close&#x3C;/</span><span class="__shiki_xbrvme">Dialog.Close</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">        &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Popup</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Portal</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'
import { createSignal } from 'solid-js'

export function ControlledDialog() {
  const [open, setOpen] = createSignal(false)

  return (
    <Dialog.Root
      open={open()}
      onOpenChange={(nextOpen, eventDetails) => {
        if (eventDetails.reason === 'outside-press') {
          eventDetails.cancel()
          return
        }
        setOpen(nextOpen)
      }}
    >
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Unsaved changes</Dialog.Title>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`,lang:`tsx`,title:`Inspecting eventDetails`}),`
`,n(a.h3,{id:`common-event-details-fields`,children:[`Common `,t(a.code,{children:`eventDetails`}),` fields`]}),`
`,n(a.ul,{children:[`
`,n(a.li,{children:[t(a.code,{children:`reason`}),`: Identifies the interaction that triggered the change (for example `,t(a.code,{children:`'trigger-press'`}),`, `,t(a.code,{children:`'escape-key'`}),`, `,t(a.code,{children:`'outside-press'`}),`, `,t(a.code,{children:`'item-press'`}),`, `,t(a.code,{children:`'keyboard'`}),`, `,t(a.code,{children:`'imperative-action'`}),`, or `,t(a.code,{children:`'none'`}),`).`]}),`
`,n(a.li,{children:[t(a.code,{children:`event`}),`: The underlying native DOM `,t(a.code,{children:`Event`}),` (if triggered by a user interaction).`]}),`
`,n(a.li,{children:[t(a.code,{children:`cancel()`}),`: Cancels the state change so uncontrolled state does not update.`]}),`
`,n(a.li,{children:[t(a.code,{children:`allowPropagation()`}),`: Allows the underlying event to propagate to parent overlays when a component would otherwise stop it.`]}),`
`,n(a.li,{children:[t(a.code,{children:`isCanceled`}),` / `,t(a.code,{children:`isPropagationAllowed`}),`: Read-only flags reflecting whether `,t(a.code,{children:`cancel()`}),` or `,t(a.code,{children:`allowPropagation()`}),` was called.`]}),`
`]}),`
`,n(a.h2,{id:`preventing-subf-ui-from-handling-a-dom-event`,children:[`Preventing `,t(a.code,{children:`@subf/ui`}),` from handling a DOM event`]}),`
`,n(a.p,{children:[`Every DOM event handler on `,t(a.code,{children:`@subf/ui`}),` parts receives an augmented event with `,t(a.code,{children:`event.preventBaseUIHandler()`}),`. Call it inside your own handler to keep native browser behavior while opting out of the primitive's built-in handler:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Dialog } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/dialog'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> GuardedTrigger</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">props</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> { </span><span class="__shiki_27bdsv">canOpen</span><span class="__shiki_1k5ro0">:</span><span class="__shiki_1zt9fc"> () </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1xjoh3"> boolean</span><span class="__shiki_1zt9fc"> }) {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Dialog.Trigger</span></span>
<span class="line"><span class="__shiki_29s5v0">      onClick</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">event</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_1zt9fc"> {</span></span>
<span class="line"><span class="__shiki_1k5ro0">        if</span><span class="__shiki_1zt9fc"> (</span><span class="__shiki_1k5ro0">!</span><span class="__shiki_1zt9fc">props.</span><span class="__shiki_27bdsv">canOpen</span><span class="__shiki_1zt9fc">()) {</span></span>
<span class="line"><span class="__shiki_1zt9fc">          event.</span><span class="__shiki_27bdsv">preventBaseUIHandler</span><span class="__shiki_1zt9fc">()</span></span>
<span class="line"><span class="__shiki_1zt9fc">        }</span></span>
<span class="line"><span class="__shiki_1zt9fc">      }</span><span class="__shiki_1lq1vq">}</span></span>
<span class="line"><span class="__shiki_1zt9fc">    ></span></span>
<span class="line"><span class="__shiki_1zt9fc">      Open</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Dialog.Trigger</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Dialog } from '@subf/ui/dialog'

export function GuardedTrigger(props: { canOpen: () => boolean }) {
  return (
    <Dialog.Trigger
      onClick={(event) => {
        if (!props.canOpen()) {
          event.preventBaseUIHandler()
        }
      }}
    >
      Open
    </Dialog.Trigger>
  )
}`,lang:`tsx`,title:`Preventing internal handler`}),`
`,t(a.h2,{id:`controlling-components-with-state`,children:`Controlling components with state`}),`
`,n(a.p,{children:[`All stateful components support both `,t(a.strong,{children:`uncontrolled`}),` (`,t(a.code,{children:`defaultValue`}),`, `,t(a.code,{children:`defaultOpen`}),`, `,t(a.code,{children:`defaultChecked`}),`) and `,t(a.strong,{children:`controlled`}),` (`,t(a.code,{children:`value`}),`, `,t(a.code,{children:`open`}),`, `,t(a.code,{children:`checked`}),` paired with `,t(a.code,{children:`onValueChange`}),`, `,t(a.code,{children:`onOpenChange`}),`, `,t(a.code,{children:`onCheckedChange`}),`) modes using standard SolidJS 2.0 signals:`]}),`
`,t(s,{html:`<pre class="shiki shiki-themes github-light github-dark-default __shiki_8t2z6i" tabindex="-1"><code><span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { Switch } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> '@subf/ui/switch'</span></span>
<span class="line"><span class="__shiki_1k5ro0">import</span><span class="__shiki_1zt9fc"> { createSignal } </span><span class="__shiki_1k5ro0">from</span><span class="__shiki_141hbl"> 'solid-js'</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">export</span><span class="__shiki_1k5ro0"> function</span><span class="__shiki_27bdsv"> NotificationsSwitch</span><span class="__shiki_1zt9fc">() {</span></span>
<span class="line"><span class="__shiki_1k5ro0">  const</span><span class="__shiki_1zt9fc"> [</span><span class="__shiki_1xjoh3">checked</span><span class="__shiki_1zt9fc">, </span><span class="__shiki_1xjoh3">setChecked</span><span class="__shiki_1zt9fc">] </span><span class="__shiki_1k5ro0">=</span><span class="__shiki_27bdsv"> createSignal</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_1xjoh3">true</span><span class="__shiki_1zt9fc">)</span></span>
<span class="line"></span>
<span class="line"><span class="__shiki_1k5ro0">  return</span><span class="__shiki_1zt9fc"> (</span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_29s5v0"> checked</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_27bdsv">checked</span><span class="__shiki_1zt9fc">()</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_29s5v0"> onCheckedChange</span><span class="__shiki_1k5ro0">=</span><span class="__shiki_1lq1vq">{</span><span class="__shiki_1zt9fc">(</span><span class="__shiki_2c9pt5">next</span><span class="__shiki_1zt9fc">) </span><span class="__shiki_1k5ro0">=></span><span class="__shiki_27bdsv"> setChecked</span><span class="__shiki_1zt9fc">(next)</span><span class="__shiki_1lq1vq">}</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">      &#x3C;</span><span class="__shiki_xbrvme">Switch.Thumb</span><span class="__shiki_1zt9fc"> /></span></span>
<span class="line"><span class="__shiki_1zt9fc">    &#x3C;/</span><span class="__shiki_xbrvme">Switch.Root</span><span class="__shiki_1zt9fc">></span></span>
<span class="line"><span class="__shiki_1zt9fc">  )</span></span>
<span class="line"><span class="__shiki_1zt9fc">}</span></span></code></pre>`,code:`import { Switch } from '@subf/ui/switch'
import { createSignal } from 'solid-js'

export function NotificationsSwitch() {
  const [checked, setChecked] = createSignal(true)

  return (
    <Switch.Root checked={checked()} onCheckedChange={(next) => setChecked(next)}>
      <Switch.Thumb />
    </Switch.Root>
  )
}`,lang:`tsx`,title:`Controlled Switch with createSignal`})]})}function a(e={}){let{wrapper:n}=Object.assign({},r(),e.components);return n?t(n,Object.assign({},e,{children:t(i,e)})):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var s=e=>t(a,Object.assign({frontmatter:l,headings:u,routePath:`/handbook/customization`,path:`handbook/customization/index`},e)),c={info:{title:`Customization`,description:`Customize @subf/ui component behavior using change event details, preventBaseUIHandler(), and controlled state in SolidJS 2.0.`,section:`Handbook`},metadata:{title:`Customization — @subf/ui`,description:`Customize @subf/ui component behavior using change event details, preventBaseUIHandler(), and controlled state in SolidJS 2.0.`}},l={title:`Customization`,description:`Customize @subf/ui component behavior using change event details, preventBaseUIHandler(), and controlled state in SolidJS 2.0.`,section:`Handbook`,baseUi:`https://base-ui.com/react/handbook/customization`},u=[{depth:2,text:`Base UI events`,slug:`base-ui-events`},{depth:3,text:`Common eventDetails fields`,slug:`common-event-details-fields`},{depth:2,text:`Preventing @subf/ui from handling a DOM event`,slug:`preventing-subf-ui-from-handling-a-dom-event`},{depth:2,text:`Controlling components with state`,slug:`controlling-components-with-state`}];export{s as default,l as frontmatter,u as headings,c as route};